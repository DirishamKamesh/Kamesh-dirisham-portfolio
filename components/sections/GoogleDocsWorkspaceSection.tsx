'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import type { User } from 'firebase/auth';
import {
  FileText,
  FolderOpen,
  PlusCircle,
  RefreshCw,
  ExternalLink,
  LogOut,
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
  FilePlus2,
  LogIn,
  Download,
  UploadCloud,
  Eye,
  EyeOff,
} from 'lucide-react';
import {
  initAuth,
  googleSignIn,
  getAccessToken,
  logout,
} from '@/lib/googleWorkspaceAuth';
import {
  profileData,
  RESUME_PDF_URL,
  RESUME_PDF_FILENAME,
} from '@/data/profile';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { soundController } from '@/lib/sound';

interface DriveDocFile {
  id: string;
  name: string;
  modifiedTime?: string;
  webViewLink?: string;
}

interface LoadedDocDetail {
  documentId: string;
  title: string;
  revisionId?: string;
  plainText: string;
}

interface PendingMutation {
  type: 'create' | 'append' | 'uploadResumePdf';
  title: string;
  content: string;
  targetDocId?: string;
  targetDocName?: string;
}

const DOSSIER_TEMPLATES = {
  officialResume: {
    title: 'Dirisham Kamesh — Frontend Developer Intern Resume',
    content: `DIRISHAM KAMESH
Frontend Developer Intern Candidate
Visakhapatnam, India | ${profileData.contact.email} | kameshdirisham.vercel.app
GitHub: ${profileData.contact.githubUrl} | LinkedIn: ${profileData.contact.linkedinUrl}

PROFILE
${profileData.heroSupportingCopy}

EDUCATION
Expected ${profileData.education.expectedGraduation} — ${profileData.education.degree} in ${profileData.education.field}
${profileData.education.institution} · Duvvada, Visakhapatnam

SKILLS
Frontend: HTML5 · CSS3 · JavaScript · React.js
Programming Languages: JavaScript · Java · C · C++ · Python
Tools & CS Fundamentals: Git · GitHub · Data Structures & Algorithms (Arrays, Strings, Searching, Sorting)

TECHNICAL PROJECTS
HackMate — Hackathon Collaboration & Skill-Matching Platform (Live Web App)
Live Demo: https://hackmatev1.netlify.app | GitHub: https://github.com/DirishamKamesh/HackMate
Technologies: HTML5, CSS3, JavaScript
• Developed a student networking and team-formation web application featuring role-compatibility scoring to match hackathon teammates by skills and roles.
• Built responsive frontend interfaces for browsing project ideas, participating in community discussions, and organizing hackathon teams.

Repo-Riddle — Interactive Codebase Exploration Platform (In Progress)
GitHub: https://github.com/DirishamKamesh/Repo-Riddlle-
Technologies: React, TypeScript, Vite, Node.js, Express
• Built a GitHub codebase ingestion workflow with SHA-based caching, vendor-file filtering, and import-graph parsing to map repository dependencies.
• Created interactive engineering challenges and a workspace interface that guide users through codebase investigation and verify solutions against pinned code evidence.

CERTIFICATION
Completed — Post Graduate Diploma in Computer Applications (PGDCA)
Coursework: C, C++, Java, Python

ACHIEVEMENTS
Hackathons — Participated in 5 Hackathons
Collaborated in teams to build and present functional software prototypes under time constraints.`,
  },
  candidateNotes: {
    title: 'Dirisham Kamesh — Frontend Intern Evaluation Notes',
    content: `INTERNSHIP CANDIDATE EVALUATION SHEET
Candidate: ${profileData.fullName}
Target Role: Frontend Developer Internship
Education: ${profileData.education.summary}
Email: ${profileData.contact.email}
GitHub: ${profileData.contact.githubUrl}
LinkedIn: ${profileData.contact.linkedinUrl}
LeetCode: ${profileData.contact.leetcodeUrl}
CodeChef: ${profileData.contact.codechefUrl}

KEY PROJECTS
1. HackMate (Live Web App) — HTML5, CSS3, JavaScript
2. Repo-Riddle (In Progress) — React, TypeScript, Vite, Node.js, Express

INTERVIEW NOTES
- Role / Team:
- Strengths observed:
- Follow-up questions:`,
  },
};

export function GoogleDocsWorkspaceSection() {
  const [needsAuth, setNeedsAuth] = useState<boolean>(true);
  const [user, setUser] = useState<User | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState<boolean>(false);

  const [files, setFiles] = useState<DriveDocFile[]>([]);
  const [isLoadingFiles, setIsLoadingFiles] = useState<boolean>(false);

  const [selectedDoc, setSelectedDoc] = useState<LoadedDocDetail | null>(null);
  const [isLoadingDoc, setIsLoadingDoc] = useState<boolean>(false);

  const [docTitle, setDocTitle] = useState<string>(
    DOSSIER_TEMPLATES.officialResume.title
  );
  const [docContent, setDocContent] = useState<string>(
    DOSSIER_TEMPLATES.officialResume.content
  );
  const [showPdfPreview, setShowPdfPreview] = useState<boolean>(false);
  const [showWorkspacePanel, setShowWorkspacePanel] = useState<boolean>(false);

  const [pendingMutation, setPendingMutation] =
    useState<PendingMutation | null>(null);
  const [isMutating, setIsMutating] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
    link?: string;
  } | null>(null);

  const confirmModalRef = useRef<HTMLDivElement | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const closeConfirmModal = useCallback(() => {
    setPendingMutation(null);
    requestAnimationFrame(() => {
      lastFocusedRef.current?.focus();
    });
  }, []);

  useEffect(() => {
    if (!pendingMutation) return;

    const modalEl = confirmModalRef.current;
    const focusableSelectors = 'button:not([disabled]), a[href]';
    const focusable = modalEl
      ? Array.from(modalEl.querySelectorAll<HTMLElement>(focusableSelectors))
      : [];
    if (focusable.length > 0) {
      focusable[0].focus();
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isMutating) {
        e.preventDefault();
        closeConfirmModal();
      } else if (e.key === 'Tab' && focusable.length > 0) {
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [pendingMutation, isMutating, closeConfirmModal]);

  const fetchRecentDocs = useCallback(async (accessToken?: string | null) => {
    const tokenToUse = accessToken ?? (await getAccessToken());
    if (!tokenToUse) {
      setNeedsAuth(true);
      return;
    }

    setIsLoadingFiles(true);
    try {
      const res = await fetch('/api/docs', {
        headers: {
          Authorization: `Bearer ${tokenToUse}`,
        },
      });

      if (res.status === 401) {
        setNeedsAuth(true);
        return;
      }

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not load Google Docs list');
      }

      setFiles(data.files ?? []);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Failed to fetch documents';
      setStatusMessage({ type: 'error', text: message });
    } finally {
      setIsLoadingFiles(false);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = initAuth(
      (authedUser, accessToken) => {
        setUser(authedUser);
        setNeedsAuth(false);
        setShowWorkspacePanel(true);
        fetchRecentDocs(accessToken);
      },
      () => {
        setUser(null);
        setNeedsAuth(true);
      }
    );
    return () => unsubscribe();
  }, [fetchRecentDocs]);

  const handleLogin = async () => {
    soundController.playSubtleTick(580);
    setIsLoggingIn(true);
    setStatusMessage(null);
    try {
      const result = await googleSignIn();
      if (result) {
        setUser(result.user);
        setNeedsAuth(false);
        setShowWorkspacePanel(true);
        await fetchRecentDocs(result.accessToken);
      }
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Google Sign-In was cancelled or failed.';
      setStatusMessage({ type: 'error', text: message });
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    soundController.playSubtleTick(420);
    await logout();
    setUser(null);
    setNeedsAuth(true);
    setFiles([]);
    setSelectedDoc(null);
    setStatusMessage(null);
  };

  const handleInspectDocument = async (documentId: string) => {
    soundController.playSubtleTick(540);
    const token = await getAccessToken();
    if (!token) {
      setNeedsAuth(true);
      return;
    }

    setIsLoadingDoc(true);
    setStatusMessage(null);
    try {
      const res = await fetch(
        `/api/docs?documentId=${encodeURIComponent(documentId)}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (res.status === 401) {
        setNeedsAuth(true);
        return;
      }

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to read Google Document');
      }

      setSelectedDoc(data);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Unable to read Google Doc';
      setStatusMessage({ type: 'error', text: message });
    } finally {
      setIsLoadingDoc(false);
    }
  };

  const openMutationConfirm = (mutation: PendingMutation) => {
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    setPendingMutation(mutation);
  };

  const requestCreateDocument = () => {
    soundController.playSubtleTick(560);
    if (!docTitle.trim()) {
      setStatusMessage({
        type: 'error',
        text: 'Please provide a document title before creating a Google Doc.',
      });
      return;
    }
    openMutationConfirm({
      type: 'create',
      title: docTitle.trim(),
      content: docContent,
    });
  };

  const requestUploadResumePdf = () => {
    soundController.playSubtleTick(580);
    openMutationConfirm({
      type: 'uploadResumePdf',
      title: RESUME_PDF_FILENAME,
      content: DOSSIER_TEMPLATES.officialResume.content,
    });
  };

  const requestAppendToSelected = () => {
    soundController.playSubtleTick(560);
    if (!selectedDoc) return;
    if (!docContent.trim()) {
      setStatusMessage({
        type: 'error',
        text: 'Please enter content to append to the selected Google Doc.',
      });
      return;
    }
    openMutationConfirm({
      type: 'append',
      title: selectedDoc.title,
      content: docContent,
      targetDocId: selectedDoc.documentId,
      targetDocName: selectedDoc.title,
    });
  };

  const confirmAndExecuteMutation = async () => {
    if (!pendingMutation) return;
    const token = await getAccessToken();
    if (!token) {
      closeConfirmModal();
      setNeedsAuth(true);
      return;
    }

    setIsMutating(true);
    setStatusMessage(null);

    try {
      const res = await fetch('/api/docs', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action: pendingMutation.type,
          title: pendingMutation.title,
          content: pendingMutation.content,
          documentId: pendingMutation.targetDocId,
        }),
      });

      if (res.status === 401) {
        setNeedsAuth(true);
        closeConfirmModal();
        return;
      }

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Google Docs operation failed');
      }

      if (pendingMutation.type === 'uploadResumePdf') {
        setStatusMessage({
          type: 'success',
          text: `Uploaded "${pendingMutation.title}" to your Google Drive.`,
          link: data.webViewLink,
        });
      } else if (pendingMutation.type === 'create') {
        setStatusMessage({
          type: 'success',
          text: `Created Google Doc "${pendingMutation.title}" in your Google Drive.`,
          link: data.webViewLink,
        });
        await fetchRecentDocs(token);
        if (data.documentId) {
          await handleInspectDocument(data.documentId);
        }
      } else {
        setStatusMessage({
          type: 'success',
          text: `Updated "${pendingMutation.targetDocName}" with your new notes.`,
          link: data.webViewLink,
        });
        if (pendingMutation.targetDocId) {
          await handleInspectDocument(pendingMutation.targetDocId);
        }
      }
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Failed to write to Google Docs API';
      setStatusMessage({ type: 'error', text: message });
    } finally {
      setIsMutating(false);
      closeConfirmModal();
    }
  };

  return (
    <section
      id="google-docs-workspace"
      aria-labelledby="google-docs-heading"
      className="bg-[var(--bg-canvas)] border-b border-[var(--border-subtle)] py-16 sm:py-24 scroll-mt-20 transition-colors duration-300"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
        {/* Compact Resume PDF Card (Collapsed Preview by Default) */}
        <ScrollReveal className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 sm:p-8 space-y-6 card-elevation">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#E63946] tracking-wide">
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>RESUME PDF &amp; OPTIONAL GOOGLE WORKSPACE EXPORT</span>
              </div>
              <h2
                id="google-docs-heading"
                className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tracking-tight"
              >
                Dirisham Kamesh — Frontend Developer Intern Resume
              </h2>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                1-page verified PDF covering HTML5, CSS3, JavaScript, React.js,
                Java, C, C++, Python, Git/GitHub, DSA fundamentals, HackMate,
                Repo-Riddle, PGDCA certification, and 5 hackathons. Phone contact
                is included inside the PDF only.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={RESUME_PDF_URL}
                download={RESUME_PDF_FILENAME}
                onClick={() => soundController.playSubtleTick(600)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-mono font-semibold bg-[#E63946] text-[#F1FAEE] hover:bg-[var(--accent-primary)] hover:text-[var(--accent-primary-fg)] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download Resume PDF</span>
              </a>

              <button
                type="button"
                aria-pressed={showPdfPreview}
                onClick={() => {
                  soundController.playSubtleTick(540);
                  setShowPdfPreview((prev) => !prev);
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono font-semibold bg-[var(--bg-canvas)] text-[var(--text-primary)] border border-[var(--border-strong)] hover:border-[var(--focus-ring)] hover:text-[var(--text-accent)] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
              >
                {showPdfPreview ? (
                  <>
                    <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Hide Preview</span>
                  </>
                ) : (
                  <>
                    <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Preview PDF</span>
                  </>
                )}
              </button>

              <a
                href={RESUME_PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundController.playSubtleTick(540)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-mono font-semibold bg-[var(--bg-canvas)] text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:text-[var(--text-accent)] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
              >
                <span>Open Tab</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Lazy-Loaded Embedded PDF Preview */}
          {showPdfPreview && (
            <div className="bg-[var(--bg-canvas)] border border-[var(--border-subtle)] overflow-hidden">
              <div className="px-4 py-2.5 border-b border-[var(--border-subtle)] flex items-center justify-between text-xs font-mono text-[var(--text-secondary)]">
                <span>INLINE PDF PREVIEW · {RESUME_PDF_FILENAME}</span>
                <span className="text-[var(--text-accent)] font-semibold">
                  1 PAGE
                </span>
              </div>
              <iframe
                src={`${RESUME_PDF_URL}#view=FitH`}
                title="Dirisham Kamesh Frontend Developer Intern Resume PDF"
                loading="lazy"
                className="w-full h-[560px] bg-white"
              />
            </div>
          )}

          {/* Compact Toggle Bar for Optional Google Docs / Drive Integration */}
          <div className="pt-5 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-2.5 text-xs text-[var(--text-secondary)]">
              <ShieldCheck
                className="w-4 h-4 text-[var(--text-accent)] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>
                <strong className="text-[var(--text-primary)]">
                  Optional Google Workspace tools:
                </strong>{' '}
                Sign in only if you want to save this Resume PDF directly to your
                Google Drive or export an editable Google Doc copy.
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {!needsAuth && user ? (
                <>
                  <span className="text-xs font-mono text-[var(--text-primary)] font-semibold">
                    {user.email || user.displayName || 'Connected'}
                  </span>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono text-[var(--text-secondary)] hover:text-[#E63946] border border-[var(--border-subtle)] hover:border-[#E63946] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                  >
                    <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Sign Out</span>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={handleLogin}
                  disabled={isLoggingIn}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] hover:bg-[#E63946] hover:text-[#F1FAEE] font-mono font-semibold text-xs transition-colors cursor-pointer disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                >
                  <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {isLoggingIn ? 'Connecting...' : 'Sign in with Google'}
                  </span>
                </button>
              )}

              {!needsAuth && user && (
                <button
                  type="button"
                  aria-pressed={showWorkspacePanel}
                  onClick={() => setShowWorkspacePanel((prev) => !prev)}
                  className="px-3 py-1.5 text-xs font-mono border border-[var(--border-strong)] text-[var(--text-primary)] hover:text-[var(--text-accent)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                >
                  {showWorkspacePanel ? 'Hide Studio' : 'Open Studio'}
                </button>
              )}
            </div>
          </div>
        </ScrollReveal>

        {/* Status Notification Banner */}
        {statusMessage && (
          <div
            role="status"
            aria-live="polite"
            className={`p-4 border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
              statusMessage.type === 'success'
                ? 'bg-[var(--bg-surface)] border-[var(--text-accent)] text-[var(--text-primary)]'
                : 'bg-[var(--bg-surface)] border-[#E63946] text-[var(--text-primary)]'
            }`}
          >
            <div className="flex items-center gap-2.5 text-sm">
              {statusMessage.type === 'success' ? (
                <CheckCircle2
                  className="w-4 h-4 text-[var(--text-accent)] shrink-0"
                  aria-hidden="true"
                />
              ) : (
                <AlertTriangle
                  className="w-4 h-4 text-[#E63946] shrink-0"
                  aria-hidden="true"
                />
              )}
              <span>{statusMessage.text}</span>
            </div>
            {statusMessage.link && (
              <a
                href={statusMessage.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[var(--text-accent)] hover:underline shrink-0"
              >
                <span>Open in Google Workspace</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        )}

        {/* Authenticated Two-Column Studio */}
        {!needsAuth && user && showWorkspacePanel && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Recent Google Docs Browser + Document Reader */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 space-y-5">
                <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
                  <div className="flex items-center gap-2">
                    <FolderOpen
                      className="w-4 h-4 text-[var(--text-accent)]"
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                      Your Recent Google Docs
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => fetchRecentDocs()}
                    disabled={isLoadingFiles}
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer disabled:opacity-50"
                  >
                    <RefreshCw
                      className={`w-3.5 h-3.5 ${
                        isLoadingFiles ? 'animate-spin' : ''
                      }`}
                      aria-hidden="true"
                    />
                    <span>Refresh</span>
                  </button>
                </div>

                {isLoadingFiles ? (
                  <p className="text-xs font-mono text-[var(--text-secondary)] py-6">
                    Loading recent documents from Google Drive...
                  </p>
                ) : files.length === 0 ? (
                  <p className="text-xs text-[var(--text-secondary)] py-4">
                    No Google Docs found yet. Use the composer to export the
                    resume or evaluation notes.
                  </p>
                ) : (
                  <ul className="space-y-2 max-h-72 overflow-y-auto pr-1">
                    {files.map((file) => {
                      const isSelected = selectedDoc?.documentId === file.id;
                      return (
                        <li key={file.id}>
                          <div
                            className={`p-3 border transition-colors flex items-center justify-between gap-2 ${
                              isSelected
                                ? 'bg-[var(--bg-elevated)] border-[var(--text-accent)]'
                                : 'bg-[var(--bg-canvas)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => handleInspectDocument(file.id)}
                              className="text-left flex-1 min-w-0 cursor-pointer"
                            >
                              <p className="text-xs font-semibold text-[var(--text-primary)] truncate">
                                {file.name}
                              </p>
                              {file.modifiedTime && (
                                <p className="text-[11px] font-mono text-[var(--text-secondary)]">
                                  Updated{' '}
                                  {new Date(
                                    file.modifiedTime
                                  ).toLocaleDateString()}
                                </p>
                              )}
                            </button>
                            {file.webViewLink && (
                              <a
                                href={file.webViewLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Open ${file.name} in Google Docs`}
                                className="p-1.5 text-[var(--text-secondary)] hover:text-[var(--text-accent)] shrink-0"
                              >
                                <ExternalLink
                                  className="w-3.5 h-3.5"
                                  aria-hidden="true"
                                />
                              </a>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              {/* Live Document Inspector */}
              <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
                  <span className="text-xs font-mono font-semibold text-[#E63946]">
                    DOCUMENT INSPECTOR
                  </span>
                  {selectedDoc && (
                    <a
                      href={`https://docs.google.com/document/d/${selectedDoc.documentId}/edit`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-mono text-[var(--text-accent)] hover:underline"
                    >
                      <span>Open in Docs</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  )}
                </div>

                {isLoadingDoc ? (
                  <p className="text-xs font-mono text-[var(--text-secondary)] py-6">
                    Reading document content...
                  </p>
                ) : selectedDoc ? (
                  <div className="space-y-3">
                    <h4 className="font-display text-base font-bold text-[var(--text-primary)]">
                      {selectedDoc.title}
                    </h4>
                    <pre className="text-xs font-mono text-[var(--text-secondary)] bg-[var(--bg-canvas)] border border-[var(--border-subtle)] p-4 max-h-64 overflow-y-auto whitespace-pre-wrap leading-relaxed">
                      {selectedDoc.plainText ||
                        '(This Google Document currently has no text content.)'}
                    </pre>
                  </div>
                ) : (
                  <p className="text-xs text-[var(--text-secondary)] py-4">
                    Select any document from the list above to read its text
                    content.
                  </p>
                )}
              </div>
            </div>

            {/* Right Column: Resume PDF & Evaluation Composer */}
            <div className="lg:col-span-7 bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
                <div>
                  <span className="text-xs font-mono font-semibold text-[#E63946] block">
                    CREATE DOC OR UPLOAD PDF TO DRIVE
                  </span>
                  <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                    Export Resume to Google Workspace
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      soundController.playSubtleTick(520);
                      setDocTitle(DOSSIER_TEMPLATES.officialResume.title);
                      setDocContent(DOSSIER_TEMPLATES.officialResume.content);
                    }}
                    className="px-3 py-1.5 text-xs font-mono bg-[#E63946] text-[#F1FAEE] font-semibold cursor-pointer transition-colors"
                  >
                    Load Resume Template
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundController.playSubtleTick(520);
                      setDocTitle(DOSSIER_TEMPLATES.candidateNotes.title);
                      setDocContent(DOSSIER_TEMPLATES.candidateNotes.content);
                    }}
                    className="px-3 py-1.5 text-xs font-mono bg-[var(--bg-canvas)] border border-[var(--border-subtle)] hover:border-[var(--focus-ring)] text-[var(--text-primary)] cursor-pointer transition-colors"
                  >
                    Load Evaluation Notes
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="gdoc-title-input"
                    className="block text-xs font-mono font-semibold text-[var(--text-secondary)]"
                  >
                    DOCUMENT TITLE
                  </label>
                  <input
                    id="gdoc-title-input"
                    type="text"
                    value={docTitle}
                    onChange={(e) => setDocTitle(e.target.value)}
                    placeholder="Enter Google Document title..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--focus-ring)]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="gdoc-content-textarea"
                    className="block text-xs font-mono font-semibold text-[var(--text-secondary)]"
                  >
                    DOCUMENT BODY
                  </label>
                  <textarea
                    id="gdoc-content-textarea"
                    rows={10}
                    value={docContent}
                    onChange={(e) => setDocContent(e.target.value)}
                    placeholder="Write or customize the document body..."
                    className="w-full px-3.5 py-3 text-xs font-mono leading-relaxed bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--focus-ring)]"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="text-xs text-[var(--text-secondary)]">
                  You will be asked to confirm before any file is uploaded or
                  written.
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={requestUploadResumePdf}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono font-semibold border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[#E63946] hover:text-[var(--text-accent)] transition-colors cursor-pointer"
                  >
                    <UploadCloud
                      className="w-4 h-4 text-[var(--text-accent)]"
                      aria-hidden="true"
                    />
                    <span>Upload Resume PDF</span>
                  </button>

                  {selectedDoc && (
                    <button
                      type="button"
                      onClick={requestAppendToSelected}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono font-semibold border border-[var(--border-strong)] text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors cursor-pointer"
                    >
                      <FilePlus2
                        className="w-4 h-4 text-[var(--text-accent)]"
                        aria-hidden="true"
                      />
                      <span>
                        Append to &ldquo;{selectedDoc.title.slice(0, 18)}&rdquo;
                      </span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={requestCreateDocument}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-mono font-semibold bg-[#E63946] text-[#F1FAEE] hover:bg-[#d62f3c] transition-colors cursor-pointer"
                  >
                    <PlusCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Create Google Doc</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Confirmation Modal for Google Drive / Docs Write Operations */}
      {pendingMutation && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-docs-mutation-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--bg-overlay)] backdrop-blur-sm p-4"
          onClick={() => {
            if (!isMutating) closeConfirmModal();
          }}
        >
          <div
            ref={confirmModalRef}
            onClick={(e) => e.stopPropagation()}
            className="bg-[var(--bg-surface)] border border-[var(--border-strong)] max-w-lg w-full p-6 sm:p-8 space-y-5 shadow-2xl"
          >
            <div className="flex items-center gap-2.5 text-[#E63946] text-xs font-mono font-semibold">
              <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>CONFIRM GOOGLE WORKSPACE WRITE</span>
            </div>

            <h3
              id="confirm-docs-mutation-title"
              className="font-display text-xl font-bold text-[var(--text-primary)]"
            >
              {pendingMutation.type === 'uploadResumePdf'
                ? `Upload "${pendingMutation.title}" to Google Drive?`
                : pendingMutation.type === 'create'
                  ? `Create Google Doc "${pendingMutation.title}"?`
                  : `Append text to "${pendingMutation.targetDocName}"?`}
            </h3>

            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {pendingMutation.type === 'uploadResumePdf'
                ? `This will upload the updated 1-page Frontend Developer Intern Resume PDF to your Google Drive.`
                : pendingMutation.type === 'create'
                  ? `This will create a new Google Document titled "${pendingMutation.title}" in your Google Drive with ${pendingMutation.content.length} characters.`
                  : `This will append ${pendingMutation.content.length} characters to "${pendingMutation.targetDocName}".`}
            </p>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-[var(--border-subtle)]">
              <button
                type="button"
                disabled={isMutating}
                onClick={closeConfirmModal}
                className="px-4 py-2 text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)] cursor-pointer disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isMutating}
                onClick={confirmAndExecuteMutation}
                className="px-5 py-2 text-xs font-mono font-semibold bg-[#E63946] text-[#F1FAEE] hover:bg-[#d62f3c] cursor-pointer disabled:opacity-50"
              >
                {isMutating
                  ? 'Saving...'
                  : pendingMutation.type === 'uploadResumePdf'
                    ? 'Confirm & Upload PDF'
                    : pendingMutation.type === 'create'
                      ? 'Confirm & Create Doc'
                      : 'Confirm & Update Doc'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
