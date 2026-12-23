/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from "react";
import { signInWithPopup, signOut } from "firebase/auth";
import {
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
} from "firebase/firestore";
import { Check, Inbox, LogOut, ShieldCheck, Trash2, X } from "lucide-react";
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  isAuthorizedAdmin,
  OperationType,
} from "../firebase";

interface InboxMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
}

interface AdminModalProps {
  isOpen: boolean;
  isAdmin: boolean;
  userEmail: string | null;
  onClose: () => void;
}

export default function AdminModal({
  isOpen,
  isAdmin,
  userEmail,
  onClose,
}: AdminModalProps) {
  const [authError, setAuthError] = useState<string | null>(null);
  const [signingIn, setSigningIn] = useState(false);
  const [messages, setMessages] = useState<InboxMessage[]>([]);
  const [messagesLoading, setMessagesLoading] = useState(false);
  const [messagesError, setMessagesError] = useState<string | null>(null);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || !isAdmin) {
      setMessages([]);
      setMessagesError(null);
      return;
    }

    setMessagesLoading(true);
    setMessagesError(null);

    const messagesQuery = query(
      collection(db, "messages"),
      orderBy("createdAt", "desc"),
      limit(50)
    );

    const unsubscribe = onSnapshot(
      messagesQuery,
      (snapshot) => {
        const items: InboxMessage[] = snapshot.docs.map((snap) => {
          const d = snap.data();
          return {
            id: snap.id,
            name: typeof d.name === "string" ? d.name : "Visitor",
            email: typeof d.email === "string" ? d.email : "",
            message: typeof d.message === "string" ? d.message : "",
            createdAt: typeof d.createdAt === "string" ? d.createdAt : "",
          };
        });
        setMessages(items);
        setMessagesLoading(false);
      },
      (error) => {
        setMessagesLoading(false);
        setMessagesError("Could not load messages right now.");
        try {
          handleFirestoreError(error, OperationType.LIST, "messages");
        } catch {
          // Structured context already logged
        }
      }
    );

    return () => unsubscribe();
  }, [isOpen, isAdmin]);

  if (!isOpen) return null;

  const handleGoogleSignIn = async () => {
    setAuthError(null);
    setSigningIn(true);
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      if (!isAuthorizedAdmin(cred.user.email, cred.user.emailVerified)) {
        await signOut(auth);
        setAuthError(
          "This Google account is not authorized to edit this portfolio."
        );
      }
    } catch {
      setAuthError("Sign-in was cancelled or blocked. Please try again.");
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    setAuthError(null);
    await signOut(auth);
    onClose();
  };

  const handleDeleteMessage = async (id: string) => {
    try {
      await deleteDoc(doc(db, "messages", id));
      setPendingDeleteId(null);
    } catch (error) {
      setMessagesError("Could not delete this message. Please try again.");
      try {
        handleFirestoreError(error, OperationType.DELETE, `messages/${id}`);
      } catch {
        // Structured context already logged
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#14090c]/85 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="owner-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#362026] bg-[#201115] p-6 text-[#f5f0d6] sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-[#362026] pb-4">
          <div>
            <p className="text-xs font-medium text-[#eba294]">Owner Access</p>
            <h2
              id="owner-modal-title"
              className="mt-1 font-display text-3xl font-bold text-[#f5f0d6]"
            >
              {isAdmin ? "Inbox & Editing" : "Owner Sign-In"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#362026] text-[#d7cfbe] hover:border-[#eba294] hover:text-[#f5f0d6] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {!isAdmin ? (
          <div className="mt-6 space-y-5">
            <p className="text-sm leading-relaxed text-[#d7cfbe]">
              Sign in with the verified owner Google account to edit portfolio
              details, manage projects, and read visitor messages.
            </p>
            {authError && (
              <p
                role="alert"
                className="rounded-md border border-red-400/40 bg-red-950/50 px-4 py-2.5 text-sm text-red-200"
              >
                {authError}
              </p>
            )}
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={signingIn}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#f5f0d6] px-6 py-2.5 text-sm font-semibold text-[#14090c] transition-colors hover:bg-[#eba294] disabled:opacity-50 cursor-pointer"
            >
              <ShieldCheck className="h-4 w-4" />
              {signingIn ? "Signing in..." : "Sign in with Google"}
            </button>
          </div>
        ) : (
          <div className="mt-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#362026] bg-[#14090c] p-4">
              <div className="min-w-0">
                <p className="text-xs text-[#eba294]">Signed in as owner</p>
                <p className="truncate text-sm font-medium text-[#f5f0d6]">
                  {userEmail}
                </p>
              </div>
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[#362026] px-3.5 text-xs font-medium text-[#d7cfbe] hover:border-[#eba294] hover:text-[#f5f0d6] cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign Out
              </button>
            </div>

            <div>
              <div className="flex items-center gap-2 border-b border-[#362026] pb-3">
                <Inbox className="h-4 w-4 text-[#eba294]" />
                <h3 className="font-display text-2xl font-bold text-[#f5f0d6]">
                  Visitor Messages ({messages.length})
                </h3>
              </div>

              {messagesError && (
                <p
                  role="alert"
                  className="mt-4 rounded-md border border-red-400/40 bg-red-950/50 px-4 py-2.5 text-sm text-red-200"
                >
                  {messagesError}
                </p>
              )}

              {messagesLoading ? (
                <p className="mt-5 text-sm text-[#d7cfbe]">
                  Loading messages...
                </p>
              ) : messages.length === 0 ? (
                <p className="mt-5 text-sm text-[#d7cfbe]">
                  No messages received yet.
                </p>
              ) : (
                <ul className="mt-4 space-y-4">
                  {messages.map((item) => (
                    <li
                      key={item.id}
                      className="rounded-xl border border-[#362026] bg-[#14090c] p-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="font-semibold text-[#f5f0d6]">
                            {item.name}
                          </p>
                          <p className="truncate text-xs text-[#eba294]">
                            {item.email}
                          </p>
                          {item.createdAt && (
                            <p className="mt-0.5 font-mono text-[11px] tabular-nums text-[#d7cfbe]">
                              {new Date(item.createdAt).toLocaleString()}
                            </p>
                          )}
                        </div>

                        <div className="flex items-center gap-2">
                          {pendingDeleteId === item.id ? (
                            <>
                              <button
                                type="button"
                                onClick={() => handleDeleteMessage(item.id)}
                                className="inline-flex min-h-[30px] items-center gap-1 rounded-md bg-red-600 px-2.5 text-xs font-medium text-white hover:bg-red-700 cursor-pointer"
                              >
                                <Check className="h-3 w-3" />
                                Delete
                              </button>
                              <button
                                type="button"
                                onClick={() => setPendingDeleteId(null)}
                                className="inline-flex min-h-[30px] items-center rounded-md border border-[#362026] px-2.5 text-xs text-[#d7cfbe] cursor-pointer"
                              >
                                Cancel
                              </button>
                            </>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setPendingDeleteId(item.id)}
                              aria-label={`Delete message from ${item.name}`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#362026] text-[#d7cfbe] hover:border-red-500 hover:text-red-400 cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                      <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-[#d7cfbe]">
                        {item.message}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
