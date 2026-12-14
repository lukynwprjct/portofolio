import { useEffect, useRef, useState } from "react";
import { badgeLabel, type Project } from "../data";

export function Modal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  /* Keyed by the project, so opening another card starts without a stale
     broken-image flag and no effect is needed to clear it. */
  const [brokenFor, setBrokenFor] = useState<string | null>(null);
  const open = project !== null;
  const broken = brokenFor === project?.title;

  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !box.current) return;
      const focusable = Array.from(
        box.current.querySelectorAll<HTMLElement>(
          "button, [href], input, textarea, [tabindex]:not([tabindex='-1'])",
        ),
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      lastFocus.current?.focus?.();
    };
  }, [open, onClose]);

  return (
    <div
      className={`modal${open ? " open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalTitle"
      aria-hidden={open ? "false" : "true"}
    >
      <div className="modal-backdrop" onClick={onClose}></div>
      <div className="modal-box" ref={box}>
        <button className="modal-close" aria-label="Tutup" onClick={onClose} ref={closeBtn}>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          >
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
        {project && (
          <>
            {project.img && !broken ? (
              <div className="modal-media">
                <img
                  src={project.img}
                  alt={project.title}
                  onError={() => setBrokenFor(project.title)}
                />
              </div>
            ) : (
              <div className="modal-media">
                <div className="ph">{project.cat}</div>
              </div>
            )}
            <div className="modal-content">
              <span className="modal-cat">
                {project.cat} · {badgeLabel[project.badge] || ""}
              </span>
              <h3 id="modalTitle">{project.title}</h3>
              <p className="modal-role">{project.role}</p>
              <span className="modal-status">{project.status}</span>
              <div className="modal-block">
                <h4>Deskripsi</h4>
                <p>{project.desc}</p>
              </div>
              <div className="modal-block">
                <h4>Teknologi</h4>
                <div className="chips">
                  {project.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
              <div className="modal-block">
                <h4>Catatan</h4>
                <p>{project.note}</p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
