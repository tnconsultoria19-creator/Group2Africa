/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import type { User } from 'firebase/auth';
import {
  listGmailMessages,
  getGmailMessageDetail,
  sendGmailMessage,
  createGmailDraft,
  trashGmailMessage,
  listGmailLabels,
  GmailAuthExpiredError,
  type GmailMessageSummary,
  type GmailMessageDetail,
  type GmailLabel,
  type ComposeEmailPayload,
} from '../services/gmailService';
import { GoogleSignInButton } from './GoogleSignInButton';

export interface GmailInitialDraft {
  to: string;
  cc?: string;
  subject: string;
  body: string;
  defaultTab?: 'inbox' | 'compose';
}

interface GmailWorkspaceModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  accessToken: string | null;
  needsAuth: boolean;
  isLoggingIn: boolean;
  authError: string | null;
  onSignIn: () => Promise<void>;
  onSignOut: () => Promise<void>;
  onTokenExpired: () => void;
  initialDraft?: GmailInitialDraft | null;
}

type PendingConfirmation =
  | {
      type: 'send';
      payload: ComposeEmailPayload;
    }
  | {
      type: 'draft';
      payload: ComposeEmailPayload;
    }
  | {
      type: 'trash';
      message: GmailMessageSummary;
    };

const SYSTEM_LABEL_OPTIONS = [
  { id: 'INBOX', label: 'Inbox' },
  { id: 'SENT', label: 'Sent' },
  { id: 'DRAFT', label: 'Drafts' },
  { id: 'ALL', label: 'All Mail' },
];

export const GmailWorkspaceModal: React.FC<GmailWorkspaceModalProps> = ({
  isOpen,
  onClose,
  user,
  accessToken,
  needsAuth,
  isLoggingIn,
  authError,
  onSignIn,
  onSignOut,
  onTokenExpired,
  initialDraft,
}) => {
  const [activeTab, setActiveTab] = useState<'inbox' | 'compose'>('inbox');
  const [messages, setMessages] = useState<GmailMessageSummary[]>([]);
  const [selectedMessage, setSelectedMessage] = useState<GmailMessageDetail | null>(null);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeLabel, setActiveLabel] = useState<string>('INBOX');
  const [customLabels, setCustomLabels] = useState<GmailLabel[]>([]);

  // Compose state
  const [composeTo, setComposeTo] = useState('');
  const [composeCc, setComposeCc] = useState('');
  const [composeSubject, setComposeSubject] = useState('');
  const [composeBody, setComposeBody] = useState('');

  // Feedback & confirmation state
  const [statusMessage, setStatusMessage] = useState<{
    kind: 'success' | 'error';
    text: string;
  } | null>(null);
  const [pendingConfirmation, setPendingConfirmation] = useState<PendingConfirmation | null>(null);
  const [isMutating, setIsMutating] = useState(false);

  // Apply initial draft whenever the modal opens with one
  useEffect(() => {
    if (!isOpen) return;
    setStatusMessage(null);
    setPendingConfirmation(null);
    if (initialDraft) {
      setComposeTo(initialDraft.to);
      setComposeCc(initialDraft.cc ?? '');
      setComposeSubject(initialDraft.subject);
      setComposeBody(initialDraft.body);
      setActiveTab(initialDraft.defaultTab ?? 'compose');
    } else {
      setActiveTab('inbox');
    }
  }, [isOpen, initialDraft]);

  const loadMessages = useCallback(
    async (queryOverride?: string, labelOverride?: string) => {
      if (!accessToken) return;
      setLoadingMessages(true);
      setStatusMessage(null);
      try {
        const list = await listGmailMessages(accessToken, {
          query: queryOverride !== undefined ? queryOverride : searchQuery,
          labelId: labelOverride !== undefined ? labelOverride : activeLabel,
          maxResults: 15,
        });
        setMessages(list);
      } catch (err) {
        if (err instanceof GmailAuthExpiredError) {
          onTokenExpired();
        } else {
          setStatusMessage({
            kind: 'error',
            text: err instanceof Error ? err.message : 'Unable to load Gmail messages.',
          });
        }
      } finally {
        setLoadingMessages(false);
      }
    },
    [accessToken, searchQuery, activeLabel, onTokenExpired]
  );

  // Load inbox messages and custom labels when modal opens and user is authenticated
  useEffect(() => {
    if (!isOpen || !accessToken || needsAuth) return;
    loadMessages();
    listGmailLabels(accessToken)
      .then((labels) => {
        const userLabels = labels
          .filter((l) => l.type === 'user')
          .sort((a, b) => a.name.localeCompare(b.name))
          .slice(0, 8);
        setCustomLabels(userLabels);
      })
      .catch((err) => {
        if (err instanceof GmailAuthExpiredError) {
          onTokenExpired();
        }
      });
  }, [isOpen, accessToken, needsAuth, activeLabel, loadMessages, onTokenExpired]);

  // Escape key closes confirmation dialog first, then modal
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (pendingConfirmation) {
          setPendingConfirmation(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, pendingConfirmation, onClose]);

  if (!isOpen) return null;

  const handleSelectMessage = async (msg: GmailMessageSummary) => {
    if (!accessToken) {
      onTokenExpired();
      return;
    }
    setLoadingDetail(true);
    setStatusMessage(null);
    try {
      const detail = await getGmailMessageDetail(accessToken, msg.id);
      setSelectedMessage(detail);
    } catch (err) {
      if (err instanceof GmailAuthExpiredError) {
        onTokenExpired();
      } else {
        setStatusMessage({
          kind: 'error',
          text: err instanceof Error ? err.message : 'Unable to read email content.',
        });
      }
    } finally {
      setLoadingDetail(false);
    }
  };

  const handleReplyToSelected = () => {
    if (!selectedMessage) return;
    const replyAddressMatch = selectedMessage.from.match(/<([^>]+)>/);
    const replyTo = replyAddressMatch ? replyAddressMatch[1] : selectedMessage.from;
    const replySubject = selectedMessage.subject.toLowerCase().startsWith('re:')
      ? selectedMessage.subject
      : `Re: ${selectedMessage.subject}`;
    setComposeTo(replyTo);
    setComposeCc('');
    setComposeSubject(replySubject);
    setComposeBody(
      `\n\n--- Original Message ---\nFrom: ${selectedMessage.from}\nDate: ${selectedMessage.date}\n\n${selectedMessage.bodyText.slice(0, 600)}`
    );
    setActiveTab('compose');
  };

  const requestComposeAction = (type: 'send' | 'draft') => {
    setStatusMessage(null);
    if (!composeTo.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(composeTo.trim())) {
      setStatusMessage({
        kind: 'error',
        text: 'Please enter a valid recipient email address before continuing.',
      });
      return;
    }
    if (!composeSubject.trim()) {
      setStatusMessage({
        kind: 'error',
        text: 'Please enter an email subject.',
      });
      return;
    }
    if (!composeBody.trim()) {
      setStatusMessage({
        kind: 'error',
        text: 'Please enter a message body.',
      });
      return;
    }
    setPendingConfirmation({
      type,
      payload: {
        to: composeTo.trim(),
        cc: composeCc.trim() || undefined,
        subject: composeSubject.trim(),
        body: composeBody,
      },
    });
  };

  const executeConfirmedAction = async () => {
    if (!pendingConfirmation || !accessToken) {
      if (!accessToken) onTokenExpired();
      setPendingConfirmation(null);
      return;
    }

    setIsMutating(true);
    setStatusMessage(null);

    try {
      if (pendingConfirmation.type === 'send') {
        await sendGmailMessage(accessToken, pendingConfirmation.payload);
        setStatusMessage({
          kind: 'success',
          text: `Email "${pendingConfirmation.payload.subject}" was sent via Gmail to ${pendingConfirmation.payload.to}.`,
        });
        setComposeSubject('');
        setComposeBody('');
        setComposeCc('');
        setPendingConfirmation(null);
        loadMessages();
      } else if (pendingConfirmation.type === 'draft') {
        await createGmailDraft(accessToken, pendingConfirmation.payload);
        setStatusMessage({
          kind: 'success',
          text: `Draft "${pendingConfirmation.payload.subject}" was saved to your Gmail Drafts folder.`,
        });
        setPendingConfirmation(null);
      } else if (pendingConfirmation.type === 'trash') {
        await trashGmailMessage(accessToken, pendingConfirmation.message.id);
        setMessages((prev) => prev.filter((m) => m.id !== pendingConfirmation.message.id));
        if (selectedMessage?.id === pendingConfirmation.message.id) {
          setSelectedMessage(null);
        }
        setStatusMessage({
          kind: 'success',
          text: `Moved "${pendingConfirmation.message.subject}" to Gmail Trash.`,
        });
        setPendingConfirmation(null);
      }
    } catch (err) {
      setPendingConfirmation(null);
      if (err instanceof GmailAuthExpiredError) {
        onTokenExpired();
      } else {
        setStatusMessage({
          kind: 'error',
          text: err instanceof Error ? err.message : 'Gmail operation failed. Please try again.',
        });
      }
    } finally {
      setIsMutating(false);
    }
  };

  const isAuthenticated = Boolean(user && accessToken && !needsAuth);

  return (
    <div
      id="gmail-workspace-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gmail-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && !pendingConfirmation) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-dark-surface/75 backdrop-blur-xs p-gutter-md overflow-y-auto"
    >
      <div className="relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded bg-surface-card border border-light-outline-variant/50 shadow-2xl overflow-hidden my-auto">
        {/* Header */}
        <div className="flex items-center justify-between gap-gutter-md px-gutter-lg py-gutter-md bg-brand-navy text-light-on-primary">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <span className="material-symbols-outlined text-2xl text-brand-orange shrink-0" aria-hidden="true">
              mail
            </span>
            <div className="min-w-0">
              <h2 id="gmail-modal-title" className="font-headline text-headline-md text-light-on-primary truncate">
                Gmail Trip Communications
              </h2>
              <p className="font-body text-body-sm text-light-on-primary/80 truncate">
                Send your Group2Africa itinerary enquiries and manage travel emails directly via Gmail
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Gmail dialog"
            className="inline-flex items-center justify-center w-9 h-9 rounded-sm text-light-on-primary/85 hover:bg-light-on-primary/15 transition-colors shrink-0"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Auth Bar or Sign-In Screen */}
        {!isAuthenticated ? (
          <div className="p-gutter-xl flex flex-col items-center text-center gap-gutter-md overflow-y-auto">
            <div className="w-14 h-14 rounded-full bg-light-surface-container flex items-center justify-center text-brand-navy">
              <span className="material-symbols-outlined text-3xl" aria-hidden="true">
                mark_email_unread
              </span>
            </div>
            <div className="max-w-lg space-y-2">
              <h3 className="font-headline text-headline-md text-text-heading">
                Connect Your Gmail Account
              </h3>
              <p className="font-body text-body-md text-text-muted">
                Sign in with Google to send Group2Africa quotation enquiries directly from your
                Gmail address, save itinerary drafts, and read or manage your travel replies in one
                place.
              </p>
            </div>

            {authError && (
              <div
                role="alert"
                className="w-full max-w-md px-gutter-md py-gutter-sm rounded-sm bg-light-error/10 border border-light-error/30 text-light-error font-body text-body-sm"
              >
                {authError}
              </div>
            )}

            <div className="pt-2">
              <GoogleSignInButton
                onClick={() => void onSignIn()}
                disabled={isLoggingIn}
                label={isLoggingIn ? 'Signing in...' : 'Sign in with Google'}
              />
            </div>

            <p className="font-body text-[12px] text-text-muted max-w-md">
              We always ask for your explicit confirmation before sending an email, saving a draft,
              or moving a message to Trash.
            </p>
          </div>
        ) : (
          <>
            {/* Connected Account & Tabs Bar */}
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm px-gutter-lg py-gutter-sm bg-light-surface-container-low border-b border-light-outline-variant/40">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('inbox')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm font-label text-label-sm transition-colors ${
                    activeTab === 'inbox'
                      ? 'bg-brand-navy text-light-on-primary'
                      : 'text-text-heading hover:bg-light-surface-container'
                  }`}
                >
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    inbox
                  </span>
                  Inbox &amp; Messages
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('compose')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm font-label text-label-sm transition-colors ${
                    activeTab === 'compose'
                      ? 'bg-brand-orange text-light-on-primary'
                      : 'text-text-heading hover:bg-light-surface-container'
                  }`}
                >
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    edit_square
                  </span>
                  Compose Email
                </button>
              </div>

              <div className="flex items-center gap-gutter-sm">
                <div className="flex items-center gap-2 text-right">
                  {user?.photoURL && (
                    <img
                      src={user.photoURL}
                      alt={user.displayName ?? 'Google account'}
                      referrerPolicy="no-referrer"
                      className="w-7 h-7 rounded-full border border-light-outline-variant/60"
                    />
                  )}
                  <div className="hidden sm:block leading-tight">
                    <p className="font-label text-[12px] text-text-heading">
                      {user?.displayName || 'Connected Account'}
                    </p>
                    <p className="font-body text-[11px] text-text-muted">{user?.email}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => void onSignOut()}
                  className="px-2.5 py-1 rounded-sm border border-light-outline-variant text-text-heading font-label text-[12px] hover:bg-surface-card transition-colors"
                >
                  Sign Out
                </button>
              </div>
            </div>

            {/* Status Banner */}
            {statusMessage && (
              <div
                role={statusMessage.kind === 'error' ? 'alert' : 'status'}
                className={`px-gutter-lg py-2.5 text-body-sm font-body flex items-center justify-between gap-2 border-b ${
                  statusMessage.kind === 'success'
                    ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
                    : 'bg-light-error/10 text-light-error border-light-error/25'
                }`}
              >
                <span>{statusMessage.text}</span>
                <button
                  type="button"
                  onClick={() => setStatusMessage(null)}
                  className="text-xs underline shrink-0"
                >
                  Dismiss
                </button>
              </div>
            )}

            {/* Main Tab Body */}
            <div className="flex-1 overflow-y-auto p-gutter-lg">
              {activeTab === 'inbox' ? (
                <div className="space-y-gutter-md">
                  {/* Search & Label Filters */}
                  <div className="flex flex-wrap items-center gap-gutter-sm">
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        void loadMessages(searchQuery, activeLabel);
                      }}
                      className="flex-1 min-w-[220px] flex items-center gap-2"
                    >
                      <input
                        type="search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search Gmail (e.g. Group2Africa, Cape Town, booking)..."
                        className="w-full px-3 py-2 rounded-sm border border-light-outline-variant/70 bg-surface-card text-text-heading font-body text-body-sm focus:border-brand-blue focus:ring-1 focus:ring-brand-blue"
                      />
                      <button
                        type="submit"
                        disabled={loadingMessages}
                        className="px-3.5 py-2 rounded-sm bg-brand-navy text-light-on-primary font-label text-label-sm hover:bg-brand-blue transition-colors whitespace-nowrap"
                      >
                        Search
                      </button>
                    </form>

                    <button
                      type="button"
                      onClick={() => void loadMessages()}
                      disabled={loadingMessages}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-sm border border-light-outline-variant text-text-heading font-label text-label-sm hover:bg-light-surface-container-low transition-colors"
                    >
                      <span className="material-symbols-outlined text-base" aria-hidden="true">
                        refresh
                      </span>
                      Refresh
                    </button>
                  </div>

                  {/* Label selector */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    {SYSTEM_LABEL_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setActiveLabel(opt.id);
                          setSelectedMessage(null);
                        }}
                        className={`px-2.5 py-1 rounded-sm font-label text-[12px] border transition-colors ${
                          activeLabel === opt.id
                            ? 'bg-brand-navy text-light-on-primary border-brand-navy'
                            : 'bg-surface-card text-text-heading border-light-outline-variant/60 hover:bg-light-surface-container-low'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                    {customLabels.map((lbl) => (
                      <button
                        key={lbl.id}
                        type="button"
                        onClick={() => {
                          setActiveLabel(lbl.id);
                          setSelectedMessage(null);
                        }}
                        className={`px-2.5 py-1 rounded-sm font-label text-[12px] border transition-colors ${
                          activeLabel === lbl.id
                            ? 'bg-brand-navy text-light-on-primary border-brand-navy'
                            : 'bg-surface-card text-text-muted border-light-outline-variant/50 hover:bg-light-surface-container-low'
                        }`}
                      >
                        {lbl.name}
                      </button>
                    ))}
                  </div>

                  {/* Two-Column Message List & Reader */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md min-h-[340px]">
                    <div className="md:col-span-5 border border-light-outline-variant/40 rounded-sm overflow-hidden flex flex-col max-h-[420px]">
                      <div className="px-3 py-2 bg-light-surface-container-low border-b border-light-outline-variant/40 font-label text-[12px] text-text-muted">
                        {loadingMessages
                          ? 'Loading messages...'
                          : `${messages.length} message${messages.length === 1 ? '' : 's'}`}
                      </div>
                      <div className="divide-y divide-light-outline-variant/30 overflow-y-auto flex-1">
                        {!loadingMessages && messages.length === 0 ? (
                          <div className="p-gutter-lg text-center font-body text-body-sm text-text-muted">
                            No messages matched this filter.
                          </div>
                        ) : (
                          messages.map((msg) => {
                            const isSelected = selectedMessage?.id === msg.id;
                            return (
                              <button
                                key={msg.id}
                                type="button"
                                onClick={() => void handleSelectMessage(msg)}
                                className={`w-full text-left px-3 py-2.5 transition-colors hover:bg-light-surface-container-low ${
                                  isSelected ? 'bg-light-surface-container/70' : 'bg-surface-card'
                                }`}
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span
                                    className={`font-label text-[12px] truncate ${
                                      msg.isUnread
                                        ? 'text-brand-navy font-semibold'
                                        : 'text-text-heading'
                                    }`}
                                  >
                                    {msg.from}
                                  </span>
                                  {msg.isUnread && (
                                    <span
                                      className="w-2 h-2 rounded-full bg-brand-orange shrink-0"
                                      title="Unread"
                                    />
                                  )}
                                </div>
                                <p
                                  className={`font-body text-body-sm truncate mt-0.5 ${
                                    msg.isUnread ? 'text-text-heading font-medium' : 'text-text-heading'
                                  }`}
                                >
                                  {msg.subject}
                                </p>
                                <p className="font-body text-[12px] text-text-muted line-clamp-1 mt-0.5">
                                  {msg.snippet}
                                </p>
                              </button>
                            );
                          })
                        )}
                      </div>
                    </div>

                    {/* Message Reader */}
                    <div className="md:col-span-7 border border-light-outline-variant/40 rounded-sm p-gutter-md bg-surface-card flex flex-col max-h-[420px] overflow-y-auto">
                      {loadingDetail ? (
                        <div className="flex-1 flex items-center justify-center font-body text-body-sm text-text-muted">
                          Loading email content...
                        </div>
                      ) : selectedMessage ? (
                        <div className="space-y-3">
                          <div className="flex items-start justify-between gap-2 pb-3 border-b border-light-outline-variant/40">
                            <div className="min-w-0">
                              <h3 className="font-headline text-headline-sm text-text-heading break-words">
                                {selectedMessage.subject}
                              </h3>
                              <p className="font-body text-[12px] text-text-muted mt-1 break-all">
                                <strong>From:</strong> {selectedMessage.from}
                              </p>
                              {selectedMessage.to && (
                                <p className="font-body text-[12px] text-text-muted break-all">
                                  <strong>To:</strong> {selectedMessage.to}
                                </p>
                              )}
                              {selectedMessage.date && (
                                <p className="font-body text-[12px] text-text-muted">
                                  <strong>Date:</strong> {selectedMessage.date}
                                </p>
                              )}
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={handleReplyToSelected}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-sm bg-brand-navy text-light-on-primary font-label text-[12px] hover:bg-brand-blue transition-colors"
                              >
                                <span className="material-symbols-outlined text-sm" aria-hidden="true">
                                  reply
                                </span>
                                Reply
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setPendingConfirmation({
                                    type: 'trash',
                                    message: selectedMessage,
                                  })
                                }
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-sm border border-light-error/40 text-light-error font-label text-[12px] hover:bg-light-error/10 transition-colors"
                              >
                                <span className="material-symbols-outlined text-sm" aria-hidden="true">
                                  delete
                                </span>
                                Trash
                              </button>
                            </div>
                          </div>

                          <pre className="whitespace-pre-wrap break-words font-body text-body-sm text-text-heading leading-relaxed">
                            {selectedMessage.bodyText || '(Empty message body)'}
                          </pre>
                        </div>
                      ) : (
                        <div className="flex-1 flex flex-col items-center justify-center text-center p-gutter-md text-text-muted">
                          <span className="material-symbols-outlined text-3xl mb-2 opacity-60" aria-hidden="true">
                            mail_outline
                          </span>
                          <p className="font-body text-body-sm">
                            Select a message from the list to read it, reply, or organize your
                            travel correspondence.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                /* Compose Email Tab */
                <div className="space-y-gutter-md">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                    <div>
                      <label
                        htmlFor="gmail-compose-to"
                        className="block font-label text-label-sm text-text-heading mb-1"
                      >
                        To *
                      </label>
                      <input
                        id="gmail-compose-to"
                        type="email"
                        value={composeTo}
                        onChange={(e) => setComposeTo(e.target.value)}
                        placeholder="enquiries@group2africa.com"
                        className="w-full px-3 py-2 rounded-sm border border-light-outline-variant/70 bg-surface-card text-text-heading font-body text-body-sm focus:border-brand-blue focus:ring-1 focus:ring-brand-blue"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="gmail-compose-cc"
                        className="block font-label text-label-sm text-text-heading mb-1"
                      >
                        CC (Optional)
                      </label>
                      <input
                        id="gmail-compose-cc"
                        type="email"
                        value={composeCc}
                        onChange={(e) => setComposeCc(e.target.value)}
                        placeholder="travelcompanion@example.com"
                        className="w-full px-3 py-2 rounded-sm border border-light-outline-variant/70 bg-surface-card text-text-heading font-body text-body-sm focus:border-brand-blue focus:ring-1 focus:ring-brand-blue"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="gmail-compose-subject"
                      className="block font-label text-label-sm text-text-heading mb-1"
                    >
                      Subject *
                    </label>
                    <input
                      id="gmail-compose-subject"
                      type="text"
                      value={composeSubject}
                      onChange={(e) => setComposeSubject(e.target.value)}
                      placeholder="Group2Africa Trip Enquiry"
                      className="w-full px-3 py-2 rounded-sm border border-light-outline-variant/70 bg-surface-card text-text-heading font-body text-body-sm focus:border-brand-blue focus:ring-1 focus:ring-brand-blue"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="gmail-compose-body"
                      className="block font-label text-label-sm text-text-heading mb-1"
                    >
                      Message *
                    </label>
                    <textarea
                      id="gmail-compose-body"
                      rows={10}
                      value={composeBody}
                      onChange={(e) => setComposeBody(e.target.value)}
                      placeholder="Write your itinerary details or travel enquiry..."
                      className="w-full px-3 py-2 rounded-sm border border-light-outline-variant/70 bg-surface-card text-text-heading font-body text-body-sm focus:border-brand-blue focus:ring-1 focus:ring-brand-blue"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-2 border-t border-light-outline-variant/40">
                    <p className="font-body text-[12px] text-text-muted">
                      Sending from <strong>{user?.email}</strong>. You will be asked to confirm
                      before any email is sent or saved.
                    </p>
                    <div className="flex items-center gap-gutter-sm">
                      <button
                        type="button"
                        onClick={() => requestComposeAction('draft')}
                        className="inline-flex items-center gap-1.5 px-gutter-md py-2 rounded-sm border border-light-outline-variant text-text-heading font-label text-label-sm hover:bg-light-surface-container-low transition-colors"
                      >
                        <span className="material-symbols-outlined text-base" aria-hidden="true">
                          drafts
                        </span>
                        Save Draft
                      </button>
                      <button
                        type="button"
                        onClick={() => requestComposeAction('send')}
                        className="inline-flex items-center gap-1.5 px-gutter-lg py-2 rounded-sm bg-brand-orange text-light-on-primary font-label text-label-sm hover:bg-light-secondary transition-colors"
                      >
                        <span className="material-symbols-outlined text-base" aria-hidden="true">
                          send
                        </span>
                        Send via Gmail
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </>
        )}

        {/* Explicit User Confirmation Modal for All Mutating/Destructive Gmail Actions */}
        {pendingConfirmation && (
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="gmail-confirm-title"
            className="absolute inset-0 z-20 flex items-center justify-center bg-dark-surface/70 backdrop-blur-xs p-gutter-md"
          >
            <div className="w-full max-w-md rounded bg-surface-card border border-light-outline-variant/60 shadow-2xl p-gutter-lg space-y-gutter-md">
              <div className="flex items-start gap-3">
                <span
                  className={`material-symbols-outlined text-2xl mt-0.5 ${
                    pendingConfirmation.type === 'trash' ? 'text-light-error' : 'text-brand-orange'
                  }`}
                  aria-hidden="true"
                >
                  {pendingConfirmation.type === 'trash'
                    ? 'delete_forever'
                    : pendingConfirmation.type === 'draft'
                    ? 'drafts'
                    : 'send'}
                </span>
                <div>
                  <h3 id="gmail-confirm-title" className="font-headline text-headline-sm text-text-heading">
                    {pendingConfirmation.type === 'send'
                      ? 'Confirm Sending Email via Gmail?'
                      : pendingConfirmation.type === 'draft'
                      ? 'Confirm Saving Draft to Gmail?'
                      : 'Confirm Moving Email to Trash?'}
                  </h3>
                  <p className="font-body text-body-sm text-text-muted mt-1">
                    {pendingConfirmation.type === 'send'
                      ? 'This will send an email from your Gmail account to the recipient listed below.'
                      : pendingConfirmation.type === 'draft'
                      ? 'This will create a new draft in your Gmail Drafts folder.'
                      : 'This message will be moved to your Gmail Trash folder.'}
                  </p>
                </div>
              </div>

              <div className="p-3 rounded-sm bg-light-surface-container-low border border-light-outline-variant/40 font-body text-[12px] text-text-heading space-y-1">
                {pendingConfirmation.type === 'trash' ? (
                  <>
                    <p>
                      <strong>Subject:</strong> {pendingConfirmation.message.subject}
                    </p>
                    <p className="break-all">
                      <strong>From:</strong> {pendingConfirmation.message.from}
                    </p>
                  </>
                ) : (
                  <>
                    <p className="break-all">
                      <strong>To:</strong> {pendingConfirmation.payload.to}
                    </p>
                    {pendingConfirmation.payload.cc && (
                      <p className="break-all">
                        <strong>CC:</strong> {pendingConfirmation.payload.cc}
                      </p>
                    )}
                    <p>
                      <strong>Subject:</strong> {pendingConfirmation.payload.subject}
                    </p>
                    <p className="text-text-muted line-clamp-3 pt-1 border-t border-light-outline-variant/30 mt-1">
                      {pendingConfirmation.payload.body}
                    </p>
                  </>
                )}
              </div>

              <div className="flex items-center justify-end gap-gutter-sm">
                <button
                  type="button"
                  disabled={isMutating}
                  onClick={() => setPendingConfirmation(null)}
                  className="px-gutter-md py-2 rounded-sm border border-light-outline-variant text-text-heading font-label text-label-sm hover:bg-light-surface-container-low"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={isMutating}
                  onClick={() => void executeConfirmedAction()}
                  className={`px-gutter-md py-2 rounded-sm text-light-on-primary font-label text-label-sm transition-colors ${
                    pendingConfirmation.type === 'trash'
                      ? 'bg-light-error hover:bg-red-700'
                      : 'bg-brand-orange hover:bg-light-secondary'
                  }`}
                >
                  {isMutating
                    ? 'Processing...'
                    : pendingConfirmation.type === 'send'
                    ? 'Confirm & Send Email'
                    : pendingConfirmation.type === 'draft'
                    ? 'Confirm & Save Draft'
                    : 'Confirm Move to Trash'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
