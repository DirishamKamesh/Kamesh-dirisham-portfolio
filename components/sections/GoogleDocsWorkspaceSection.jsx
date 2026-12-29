'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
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
import { cn } from '@/lib/utils';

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
  const [needsAuth, setNeedsAuth] = useState(true);
  const [user, setUser] = useState(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [files, setFiles] = useState([]);
  const [isLoadingFiles, setIsLoadingFiles] = useState(false);

  const [selectedDoc, setSelectedDoc] = useState(null);
  const [isLoadingDoc, setIsLoadingDoc] = useState(false);

  const [docTitle, setDocTitle] = useState(
    DOSSIER_TEMPLATES.officialResume.title
  );
  const [docContent, setDocContent] = useState(
    DOSSIER_TEMPLATES.officialResume.content
  );
  const [showPdfPreview, setShowPdfPreview] = useState(false);
  const [showWorkspacePanel, setShowWorkspacePanel] = useState(false);

  const [pendingMutation, setPendingMutation] = useState(null);
  const [isMutating, setIsMutating] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  const confirmModalRef = useRef(null);
  const lastFocusedRef = useRef(null);

  const closeConfirmModal = useCallback(() => {
    setPendingMutation(null);
    requestAnimationFrame(() => {
      if (
        lastFocusedRef.current &&
        typeof lastFocusedRef.current.focus === 'function'
      ) {
        lastFocusedRef.current.focus();
      }
    });
  }, []);

  useEffect(() => {
    if (!pendingMutation) return;

    const modalEl = confirmModalRef.current;
    const focusableSelectors = 'button:not([disabled]), a[href]';
    const focusable = modalEl
      ? Array.from(modalEl.querySelectorAll(focusableSelectors))
      : [];
    if (focusable.length > 0) {
      focusable[0].focus();
    }

    const handleKeyDown = (e) => {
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

  const fetchRecentDocs = useCallback(async (accessToken) => {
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

  const handleInspectDocument = async (documentId) => {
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

  const openMutationConfirm = (mutation) => {
    lastFocusedRef.current = document.activeElement;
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
      className="portfolio-section docs-section"
    >
      <div className="container docs-stack">
        <ScrollReveal className="docs-resume-card">
          <div className="docs-resume-row">
            <div className="docs-resume-copy">
              <div className="section-kicker">
                <FileText className="icon-35" aria-hidden="true" />
                <span>RESUME PDF &amp; OPTIONAL GOOGLE WORKSPACE EXPORT</span>
              </div>
              <h2 id="google-docs-heading" className="docs-resume-title">
                Dirisham Kamesh — Frontend Developer Intern Resume
              </h2>
              <p className="text-sm text-secondary leading-relaxed">
                1-page verified PDF covering HTML5, CSS3, JavaScript, React.js,
                Java, C, C++, Python, Git/GitHub, DSA fundamentals, HackMate,
                Repo-Riddle, PGDCA certification, and 5 hackathons. Phone
                contact is included inside the PDF only.
              </p>
            </div>

            <div className="docs-resume-actions">
              <a
                href={RESUME_PDF_URL}
                download={RESUME_PDF_FILENAME}
                onClick={() => soundController.playSubtleTick(600)}
                className="docs-btn-red focus-ring"
              >
                <Download className="icon-35" aria-hidden="true" />
                <span>Download Resume PDF</span>
              </a>

              <button
                type="button"
                aria-pressed={showPdfPreview}
                onClick={() => {
                  soundController.playSubtleTick(540);
                  setShowPdfPreview((prev) => !prev);
                }}
                className="docs-btn-outline focus-ring"
              >
                {showPdfPreview ? (
                  <>
                    <EyeOff className="icon-35" aria-hidden="true" />
                    <span>Hide Preview</span>
                  </>
                ) : (
                  <>
                    <Eye className="icon-35" aria-hidden="true" />
                    <span>Preview PDF</span>
                  </>
                )}
              </button>

              <a
                href={RESUME_PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundController.playSubtleTick(540)}
                className="docs-btn-subtle focus-ring"
              >
                <span>Open Tab</span>
                <ExternalLink className="icon-35" aria-hidden="true" />
              </a>
            </div>
          </div>

          {showPdfPreview && (
            <div className="docs-pdf-box">
              <div className="docs-pdf-bar">
                <span>INLINE PDF PREVIEW · {RESUME_PDF_FILENAME}</span>
                <span className="text-accent fw-semibold">1 PAGE</span>
              </div>
              <iframe
                src={`${RESUME_PDF_URL}#view=FitH`}
                title="Dirisham Kamesh Frontend Developer Intern Resume PDF"
                loading="lazy"
                className="docs-pdf-iframe"
              />
            </div>
          )}

          <div className="docs-auth-bar">
            <div className="docs-auth-note">
              <ShieldCheck
                className="icon-4 text-accent"
                aria-hidden="true"
                style={{ marginTop: '2px' }}
              />
              <span>
                <strong className="text-primary">
                  Optional Google Workspace tools:
                </strong>{' '}
                Sign in only if you want to save this Resume PDF directly to
                your Google Drive or export an editable Google Doc copy.
              </span>
            </div>

            <div className="docs-auth-controls">
              {!needsAuth && user ? (
                <>
                  <span className="font-mono text-xs text-primary fw-semibold">
                    {user.email || user.displayName || 'Connected'}
                  </span>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="docs-btn-subtle focus-ring"
                  >
                    <LogOut className="icon-35" aria-hidden="true" />
                    <span>Sign Out</span>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={handleLogin}
                  disabled={isLoggingIn}
                  className="docs-btn-primary focus-ring"
                >
                  <LogIn className="icon-35" aria-hidden="true" />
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
                  className="docs-btn-outline focus-ring"
                >
                  {showWorkspacePanel ? 'Hide Studio' : 'Open Studio'}
                </button>
              )}
            </div>
          </div>
        </ScrollReveal>

        {statusMessage && (
          <div
            role="status"
            aria-live="polite"
            className={cn(
              'docs-status-banner',
              statusMessage.type === 'error' && 'is-error'
            )}
          >
            <div className="flex-row-gap-2 text-sm">
              {statusMessage.type === 'success' ? (
                <CheckCircle2
                  className="icon-4 text-accent"
                  aria-hidden="true"
                />
              ) : (
                <AlertTriangle className="icon-4 text-red" aria-hidden="true" />
              )}
              <span>{statusMessage.text}</span>
            </div>
            {statusMessage.link && (
              <a
                href={statusMessage.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-row-gap-2 font-mono text-xs fw-semibold text-accent hover-underline"
              >
                <span>Open in Google Workspace</span>
                <ExternalLink className="icon-35" aria-hidden="true" />
              </a>
            )}
          </div>
        )}

        {!needsAuth && user && showWorkspacePanel && (
          <div className="docs-studio-grid">
            <div className="docs-studio-left">
              <div className="docs-panel">
                <div className="docs-panel-head">
                  <div className="flex-row-gap-2">
                    <FolderOpen
                      className="icon-4 text-accent"
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-lg fw-bold text-primary">
                      Your Recent Google Docs
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => fetchRecentDocs()}
                    disabled={isLoadingFiles}
                    className="docs-btn-subtle focus-ring"
                    style={{ border: 'none', padding: '0.25rem 0.5rem' }}
                  >
                    <RefreshCw
                      className={cn(
                        'icon-35',
                        isLoadingFiles && 'is-spinning'
                      )}
                      aria-hidden="true"
                    />
                    <span>Refresh</span>
                  </button>
                </div>

                {isLoadingFiles ? (
                  <p className="font-mono text-xs text-secondary">
                    Loading recent documents from Google Drive...
                  </p>
                ) : files.length === 0 ? (
                  <p className="text-xs text-secondary">
                    No Google Docs found yet. Use the composer to export the
                    resume or evaluation notes.
                  </p>
                ) : (
                  <ul className="docs-file-list">
                    {files.map((file) => {
                      const isSelected = selectedDoc?.documentId === file.id;
                      return (
                        <li key={file.id}>
                          <div
                            className={cn(
                              'docs-file-row',
                              isSelected && 'is-selected'
                            )}
                          >
                            <button
                              type="button"
                              onClick={() => handleInspectDocument(file.id)}
                              className="docs-file-btn"
                            >
                              <p className="text-xs fw-semibold text-primary truncate">
                                {file.name}
                              </p>
                              {file.modifiedTime && (
                                <p className="font-mono text-xs text-secondary">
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
                                className="text-secondary focus-ring"
                                style={{ padding: '0.375rem' }}
                              >
                                <ExternalLink
                                  className="icon-35"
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

              <div className="docs-panel">
                <div className="docs-panel-head">
                  <span className="font-mono text-xs fw-semibold text-red">
                    DOCUMENT INSPECTOR
                  </span>
                  {selectedDoc && (
                    <a
                      href={`https://docs.google.com/document/d/${selectedDoc.documentId}/edit`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-row-gap-2 font-mono text-xs text-accent hover-underline"
                    >
                      <span>Open in Docs</span>
                      <ExternalLink className="icon-3" aria-hidden="true" />
                    </a>
                  )}
                </div>

                {isLoadingDoc ? (
                  <p className="font-mono text-xs text-secondary">
                    Reading document content...
                  </p>
                ) : selectedDoc ? (
                  <div className="stack-sm">
                    <h4 className="font-display text-base fw-bold text-primary">
                      {selectedDoc.title}
                    </h4>
                    <pre className="docs-inspector-pre">
                      {selectedDoc.plainText ||
                        '(This Google Document currently has no text content.)'}
                    </pre>
                  </div>
                ) : (
                  <p className="text-xs text-secondary">
                    Select any document from the list above to read its text
                    content.
                  </p>
                )}
              </div>
            </div>

            <div className="docs-studio-right docs-panel is-composer">
              <div className="docs-composer-head">
                <div>
                  <span className="font-mono text-xs fw-semibold text-red">
                    CREATE DOC OR UPLOAD PDF TO DRIVE
                  </span>
                  <h3 className="font-display text-xl fw-bold text-primary">
                    Export Resume to Google Workspace
                  </h3>
                </div>

                <div className="flex-row-wrap">
                  <button
                    type="button"
                    onClick={() => {
                      soundController.playSubtleTick(520);
                      setDocTitle(DOSSIER_TEMPLATES.officialResume.title);
                      setDocContent(DOSSIER_TEMPLATES.officialResume.content);
                    }}
                    className="docs-btn-red focus-ring"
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
                    className="docs-btn-subtle focus-ring"
                  >
                    Load Evaluation Notes
                  </button>
                </div>
              </div>

              <div className="contact-form">
                <div className="contact-field">
                  <label
                    htmlFor="gdoc-title-input"
                    className="font-mono text-xs fw-semibold text-secondary"
                  >
                    DOCUMENT TITLE
                  </label>
                  <input
                    id="gdoc-title-input"
                    type="text"
                    value={docTitle}
                    onChange={(e) => setDocTitle(e.target.value)}
                    placeholder="Enter Google Document title..."
                    className="docs-field-input"
                  />
                </div>

                <div className="contact-field">
                  <label
                    htmlFor="gdoc-content-textarea"
                    className="font-mono text-xs fw-semibold text-secondary"
                  >
                    DOCUMENT BODY
                  </label>
                  <textarea
                    id="gdoc-content-textarea"
                    rows={10}
                    value={docContent}
                    onChange={(e) => setDocContent(e.target.value)}
                    placeholder="Write or customize the document body..."
                    className="docs-field-textarea"
                  />
                </div>
              </div>

              <div className="docs-composer-footer">
                <p className="text-xs text-secondary">
                  You will be asked to confirm before any file is uploaded or
                  written.
                </p>

                <div className="flex-row-wrap-3">
                  <button
                    type="button"
                    onClick={requestUploadResumePdf}
                    className="docs-btn-outline focus-ring"
                  >
                    <UploadCloud
                      className="icon-4 text-accent"
                      aria-hidden="true"
                    />
                    <span>Upload Resume PDF</span>
                  </button>

                  {selectedDoc && (
                    <button
                      type="button"
                      onClick={requestAppendToSelected}
                      className="docs-btn-outline focus-ring"
                    >
                      <FilePlus2
                        className="icon-4 text-accent"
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
                    className="docs-btn-red focus-ring"
                  >
                    <PlusCircle className="icon-4" aria-hidden="true" />
                    <span>Create Google Doc</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {pendingMutation && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-docs-mutation-title"
          className="modal-overlay"
          onClick={() => {
            if (!isMutating) closeConfirmModal();
          }}
        >
          <div
            ref={confirmModalRef}
            onClick={(e) => e.stopPropagation()}
            className="modal-panel is-compact"
          >
            <div className="section-kicker">
              <AlertTriangle className="icon-4" aria-hidden="true" />
              <span>CONFIRM GOOGLE WORKSPACE WRITE</span>
            </div>

            <h3
              id="confirm-docs-mutation-title"
              className="font-display text-xl fw-bold text-primary"
            >
              {pendingMutation.type === 'uploadResumePdf'
                ? `Upload "${pendingMutation.title}" to Google Drive?`
                : pendingMutation.type === 'create'
                  ? `Create Google Doc "${pendingMutation.title}"?`
                  : `Append text to "${pendingMutation.targetDocName}"?`}
            </h3>

            <p className="text-sm text-secondary leading-relaxed">
              {pendingMutation.type === 'uploadResumePdf'
                ? 'This will upload the updated 1-page Frontend Developer Intern Resume PDF to your Google Drive.'
                : pendingMutation.type === 'create'
                  ? `This will create a new Google Document titled "${pendingMutation.title}" in your Google Drive with ${pendingMutation.content.length} characters.`
                  : `This will append ${pendingMutation.content.length} characters to "${pendingMutation.targetDocName}".`}
            </p>

            <div
              className="flex-row-wrap-3"
              style={{
                justifyContent: 'flex-end',
                paddingTop: '0.75rem',
                borderTop: '1px solid var(--border-subtle)',
              }}
            >
              <button
                type="button"
                disabled={isMutating}
                onClick={closeConfirmModal}
                className="docs-btn-subtle focus-ring"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isMutating}
                onClick={confirmAndExecuteMutation}
                className="docs-btn-red focus-ring"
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
