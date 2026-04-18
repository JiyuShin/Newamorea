"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const TOPBAR_CENTER_TEXT_STYLE = {
  fontFamily: '"Instrument Sans", sans-serif',
  lineHeight: "110%",
  letterSpacing: "-0.32px",
};

function ProjectTitleMark() {
  return (
    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center" aria-hidden="true">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path
          d="M4.75 10.2L12 4.5L19.25 10.2V18.25C19.25 18.6642 18.9142 19 18.5 19H5.5C5.08579 19 4.75 18.6642 4.75 18.25V10.2Z"
          fill="#404045"
        />
        <path
          d="M9.5 19V13.75C9.5 13.3358 9.83579 13 10.25 13H13.75C14.1642 13 14.5 13.3358 14.5 13.75V19"
          stroke="#F7F7F8"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M3.5 11.25L11.0788 5.29593C11.6249 4.86728 12.3751 4.86728 12.9212 5.29593L20.5 11.25"
          stroke="#404045"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export default function TopBarProjectBreadcrumb({
  projectMetaHref,
  projectMetaLabel,
  isEditingTitle,
  projectTitle,
  draftTitle,
  setDraftTitle,
  setIsEditingTitle,
  commitTitle,
}) {
  return (
    <div className="pointer-events-auto flex w-[402px] justify-self-start pl-[2px] pt-0.5">
      <motion.div
        layout
        className="flex w-full max-w-[420px] items-center gap-3 text-[16px] font-medium text-slate-700/88"
        style={TOPBAR_CENTER_TEXT_STYLE}
        transition={{ layout: { duration: 0.28, ease: [0.22, 1, 0.36, 1] } }}
      >
        <Link
          href={projectMetaHref}
          className="inline-flex shrink-0 items-center justify-center transition hover:opacity-80"
          aria-label="Go to projects"
          title="Back to projects"
        >
          <ProjectTitleMark />
        </Link>
        <Link
          href={projectMetaHref}
          className="inline-flex shrink-0 transition hover:text-slate-900"
          style={TOPBAR_CENTER_TEXT_STYLE}
        >
          {projectMetaLabel}
        </Link>
        <span className="text-slate-400/80">/</span>
        <div className="min-w-0 flex-1">
          {isEditingTitle ? (
            <motion.input
              layout="position"
              value={draftTitle}
              onChange={(event) => setDraftTitle(event.target.value)}
              onBlur={commitTitle}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  commitTitle();
                }
                if (event.key === "Escape") {
                  setDraftTitle(projectTitle || "Untitled Project");
                  setIsEditingTitle(false);
                }
              }}
              autoFocus
              className="w-full border-none bg-transparent px-0 py-0 text-[16px] font-medium text-slate-800 outline-none shadow-none"
              style={TOPBAR_CENTER_TEXT_STYLE}
              aria-label="Project title"
              transition={{ layout: { duration: 0.28, ease: [0.22, 1, 0.36, 1] } }}
            />
          ) : (
            <motion.button
              layout="position"
              type="button"
              onClick={() => setIsEditingTitle(true)}
              className="max-w-full truncate text-left text-[16px] font-medium text-slate-700/88 transition hover:text-slate-900"
              style={TOPBAR_CENTER_TEXT_STYLE}
              aria-label="Edit project title"
              title="Rename project"
              transition={{ layout: { duration: 0.28, ease: [0.22, 1, 0.36, 1] } }}
            >
              {projectTitle || "Untitled Project"}
            </motion.button>
          )}
        </div>
      </motion.div>
    </div>
  );
}

