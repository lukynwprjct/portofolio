import { useEffect, useMemo, useRef, useState } from "react";
import {
  PROJECTS,
  SEED_COMMENTS,
  WHATSAPP,
  type CommentItem,
  type Project,
} from "@/portfolio/data";
import {
  IconArrow,
  IconBell,
  IconChat,
  IconClose,
  IconCopy,
  IconDownload,
  IconExit,
  IconExternal,
  IconFolder,
  IconGear,
  IconGrid,
  IconImage,
  IconMenu,
  IconPlus,
  IconReset,
  IconSearch,
  IconShield,
  IconTrash,
} from "./icons";
import "./admin.css";

const COMMENT_STORE = "luxky-comments-demo";
const DRAFT_STORE = "luxky-admin-drafts";
const VERSION = "8.1.0";
const TODAY = new Date().toLocaleDateString("id-ID", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

type View = "overview" | "projects" | "comments" | "settings";
type Draft = Project & { id: string; createdAt: number };
type Selected = { project: Project; draftId?: string } | null;

const VIEW_LABEL: Record<View, string> = {
  overview: "Ringkasan",
  projects: "Proyek",
  comments: "Komentar",
  settings: "Pengaturan",
};

const BADGE_LABEL: Record<Project["badge"], string> = {
  official: "Resmi",
  local: "Lokal",
  draft: "Draf",
};

const CATS = Array.from(new Set(PROJECTS.map((p) => p.cat)));

function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const value = JSON.parse(raw);
    return (value ?? fallback) as T;
  } catch {
    return fallback;
  }
}

function writeJSON(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* blocked storage only costs the prototype its memory */
  }
}

function initialComments(): CommentItem[] {
  const saved = readJSON<CommentItem[] | null>(COMMENT_STORE, null);
  return Array.isArray(saved) ? saved : SEED_COMMENTS;
}

function initialDrafts(): Draft[] {
  const saved = readJSON<Draft[] | null>(DRAFT_STORE, null);
  if (!Array.isArray(saved)) return [];
  return saved.filter((d) => d && typeof d.title === "string");
}

function cleanDraft(d: Draft): Project {
  return {
    title: d.title,
    role: d.role,
    cat: d.cat,
    img: d.img,
    badge: d.badge,
    desc: d.desc,
    tech: d.tech,
    status: d.status,
    note: d.note,
  };
}

/** Esc closes, Tab stays inside, background does not scroll. */
function useDialog(open: boolean, onClose: () => void) {
  const panel = useRef<HTMLDivElement | null>(null);
  const first = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef(onClose);
  useEffect(() => {
    closeRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    first.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeRef.current();
        return;
      }
      if (e.key !== "Tab" || !panel.current) return;
      const nodes = panel.current.querySelectorAll<HTMLElement>(
        'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled])',
      );
      if (!nodes.length) return;
      const firstNode = nodes[0];
      const lastNode = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === firstNode) {
        e.preventDefault();
        lastNode.focus();
      } else if (!e.shiftKey && document.activeElement === lastNode) {
        e.preventDefault();
        firstNode.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = oldOverflow;
      previous?.focus?.();
    };
  }, [open]);

  return { panel, first };
}

export function AdminApp() {
  const [view, setView] = useState<View>("overview");
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("all");
  const [drafts, setDrafts] = useState<Draft[]>(initialDrafts);
  const [comments, setComments] = useState<CommentItem[]>(initialComments);
  const [selected, setSelected] = useState<Selected>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | undefined>(undefined);

  const notify = (message: string) => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2600);
  };

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  const allProjects = useMemo<Project[]>(() => [...drafts, ...PROJECTS], [drafts]);
  const official = PROJECTS.filter((p) => p.badge === "official").length;
  const withPhoto = PROJECTS.filter((p) => p.img).length;
  const pending = PROJECTS.filter((p) => p.badge === "draft").length;

  const catCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of allProjects) map.set(p.cat, (map.get(p.cat) ?? 0) + 1);
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
  }, [allProjects]);
  const maxCat = Math.max(1, ...catCounts.map(([, n]) => n));

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allProjects.filter((p) => {
      if (cat !== "all" && p.cat !== cat) return false;
      if (!q) return true;
      const haystack = [p.title, p.role, p.cat, p.desc, ...p.tech].join(" ").toLowerCase();
      return haystack.includes(q);
    });
  }, [allProjects, cat, query]);

  const go = (next: View) => {
    setView(next);
    setMenuOpen(false);
    if (next === "comments" || next === "settings") setQuery("");
    window.scrollTo(0, 0);
  };

  const changeQuery = (value: string) => {
    setQuery(value);
    if (value && view !== "projects" && view !== "overview") setView("projects");
  };

  const copy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      notify(`${label} disalin`);
    } catch {
      notify("Browser menolak akses clipboard");
    }
  };

  const exportJSON = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      note: "Draf admin hanya tersimpan di browser ini; data dasar berasal dari data.ts.",
      projects: [...drafts.map(cleanDraft), ...PROJECTS],
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "portofolio-projects.json";
    link.click();
    URL.revokeObjectURL(url);
    notify("JSON proyek diunduh");
  };

  const removeComment = (index: number) => {
    const next = comments.filter((_, i) => i !== index);
    setComments(next);
    writeJSON(COMMENT_STORE, next);
    notify("Komentar dihapus dari perangkat ini");
  };

  const resetComments = () => {
    setComments(SEED_COMMENTS);
    writeJSON(COMMENT_STORE, SEED_COMMENTS);
    notify("Komentar contoh dipulihkan");
  };

  const removeDraft = (id: string) => {
    const next = drafts.filter((d) => d.id !== id);
    setDrafts(next);
    writeJSON(DRAFT_STORE, next);
    setSelected(null);
    notify("Draf lokal dihapus");
  };

  const saveDraft = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const fd = new FormData(event.currentTarget);
    const title = String(fd.get("title") ?? "").trim();
    const role = String(fd.get("role") ?? "").trim();
    const desc = String(fd.get("desc") ?? "").trim();
    if (!title || !role || !desc) {
      notify("Judul, peran, dan deskripsi wajib diisi");
      return;
    }
    const draft: Draft = {
      id:
        typeof crypto !== "undefined" && "randomUUID" in crypto
          ? crypto.randomUUID()
          : String(Date.now()),
      createdAt: Date.now(),
      title,
      role,
      desc,
      cat: String(fd.get("cat") ?? CATS[0]),
      status: String(fd.get("status") ?? "Draf lokal").trim() || "Draf lokal",
      note: String(fd.get("note") ?? "").trim(),
      tech: String(fd.get("tech") ?? "")
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      badge: "draft",
      img: null,
    };
    const next = [draft, ...drafts];
    setDrafts(next);
    writeJSON(DRAFT_STORE, next);
    setFormOpen(false);
    notify("Draf baru disimpan di browser ini");
  };


  const draftCount = drafts.length;
  const draftCountAll = pending + draftCount;

  return (
    <div className="ad">
      <button
        type="button"
        className={`ad-scrim ${menuOpen ? "is-open" : ""}`}
        aria-label="Tutup menu"
        tabIndex={menuOpen ? 0 : -1}
        onClick={() => setMenuOpen(false)}
      />

      <aside className={`ad-side ${menuOpen ? "is-open" : ""}`}>
        <div className="ad-brand">
          <span className="ad-brand-mark">L</span>
          <span className="ad-brand-text">
            <strong>Luky Irfandi</strong>
            <small>Admin workspace</small>
          </span>
        </div>

        <p className="ad-side-label">Ruang kerja</p>
        <nav className="ad-nav" aria-label="Navigasi admin">
          <button
            type="button"
            className={view === "overview" ? "is-active" : ""}
            aria-current={view === "overview" ? "page" : undefined}
            onClick={() => go("overview")}
          >
            <IconGrid />
            Ringkasan
          </button>
          <button
            type="button"
            className={view === "projects" ? "is-active" : ""}
            aria-current={view === "projects" ? "page" : undefined}
            onClick={() => go("projects")}
          >
            <IconFolder />
            Proyek
            <span className="ad-count">{allProjects.length}</span>
          </button>
          <button
            type="button"
            className={view === "comments" ? "is-active" : ""}
            aria-current={view === "comments" ? "page" : undefined}
            onClick={() => go("comments")}
          >
            <IconChat />
            Komentar
            <span className="ad-count">{comments.length}</span>
          </button>
          <button
            type="button"
            className={view === "settings" ? "is-active" : ""}
            aria-current={view === "settings" ? "page" : undefined}
            onClick={() => go("settings")}
          >
            <IconGear />
            Pengaturan
          </button>
        </nav>

        <div className="ad-side-card">
          <span className="ad-side-card-kicker">Situs publik</span>
          <p>v{VERSION} · GitHub Pages</p>
          <a href="./" target="_blank" rel="noopener noreferrer">
            Buka portofolio
            <IconArrow />
          </a>
        </div>

        <div className="ad-user">
          <span className="ad-avatar">LI</span>
          <span className="ad-user-text">
            <strong>Luky Irfandi</strong>
            <small>Pemilik</small>
          </span>
          <a href="./" aria-label="Keluar ke situs publik">
            <IconExit />
          </a>
        </div>
      </aside>

      <div className="ad-main">
        <header className="ad-top">
          <button
            type="button"
            className="ad-menu"
            aria-label="Buka menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <IconMenu />
          </button>
          <div className="ad-crumb">
            Admin <span>/</span> <strong>{VIEW_LABEL[view]}</strong>
          </div>
          <div className="ad-top-tools">
            <label className="ad-search">
              <IconSearch />
              <input
                type="search"
                value={query}
                onChange={(e) => changeQuery(e.target.value)}
                placeholder="Cari proyek…"
                aria-label="Cari proyek"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Bersihkan pencarian"
                  onClick={() => setQuery("")}
                >
                  <IconClose />
                </button>
              )}
            </label>
            <span className="ad-date">{TODAY}</span>
            <button type="button" className="ad-icon-btn" aria-label="Notifikasi">
              <IconBell />
              <i aria-hidden="true" />
            </button>
          </div>
        </header>

        <div className="ad-wrap">
          {view === "overview" && (
            <>
              <section className="ad-hero">
                <div>
                  <p className="ad-kicker">Ringkasan · {TODAY}</p>
                  <h1>
                    Selamat datang, <em>Luky.</em>
                  </h1>
                  <p className="ad-lead">
                    Semua proyek, komentar, dan tautan portofolio dalam satu tempat. Data
                    utama dibaca dari <code>data.ts</code>; draf dan komentar tersimpan di
                    browser ini.
                  </p>
                </div>
                <div className="ad-hero-actions">
                  <a className="ad-btn ad-btn--dark" href="./" target="_blank" rel="noopener noreferrer">
                    Lihat situs
                    <IconExternal />
                  </a>
                  <button type="button" className="ad-btn ad-btn--ghost" onClick={exportJSON}>
                    <IconDownload />
                    Ekspor JSON
                  </button>
                </div>
              </section>

              <section className="ad-stats" aria-label="Statistik portofolio">
                <article className="ad-stat">
                  <span className="ad-stat-ico">
                    <IconFolder />
                  </span>
                  <p>Total proyek</p>
                  <strong>
                    {allProjects.length}
                    {draftCount > 0 && <small>+{draftCount} draf</small>}
                  </strong>
                  <span className="ad-stat-sub">
                    {official} resmi · {PROJECTS.length - official - pending} lokal ·{" "}
                    {draftCountAll} draf
                  </span>
                </article>
                <article className="ad-stat">
                  <span className="ad-stat-ico">
                    <IconShield />
                  </span>
                  <p>Proyek resmi</p>
                  <strong>{official}</strong>
                  <span className="ad-stat-sub">
                    {Math.round((official / PROJECTS.length) * 100)}% dari portofolio
                  </span>
                </article>
                <article className="ad-stat">
                  <span className="ad-stat-ico">
                    <IconImage />
                  </span>
                  <p>Punya foto</p>
                  <strong>{withPhoto}</strong>
                  <span className="ad-stat-sub">
                    {PROJECTS.length - withPhoto} proyek masih tanpa gambar
                  </span>
                </article>
                <article className="ad-stat">
                  <span className="ad-stat-ico">
                    <IconChat />
                  </span>
                  <p>Perlu konfirmasi</p>
                  <strong>{pending}</strong>
                  <span className="ad-stat-sub">menunggu sumber dari pemilik</span>
                </article>
              </section>

              <div className="ad-grid">
                <section className="ad-card ad-table-card">
                  <header className="ad-card-head">
                    <div>
                      <h2>Proyek terbaru</h2>
                      <p className="ad-card-sub">
                        {filtered.length} dari {allProjects.length} item
                      </p>
                    </div>
                    <button type="button" className="ad-text-btn" onClick={() => go("projects")}>
                      Kelola semua
                      <IconArrow />
                    </button>
                  </header>
                  <ProjectList
                    projects={filtered.slice(0, 7)}
                    onSelect={(p) => {
                      const draft = drafts.find((d) => d.id === (p as Draft).id);
                      setSelected({ project: p, draftId: draft?.id });
                    }}
                  />
                  {filtered.length === 0 && (
                    <p className="ad-empty">Tidak ada proyek yang cocok dengan pencarian.</p>
                  )}
                </section>

                <aside className="ad-rail">
                  <section className="ad-card">
                    <header className="ad-card-head">
                      <div>
                        <h2>Sebaran kategori</h2>
                        <p className="ad-card-sub">Termasuk draf lokal</p>
                      </div>
                    </header>
                    <div className="ad-card-body">
                      <ul className="ad-cats">
                        {catCounts.map(([name, n]) => (
                          <li key={name}>
                            <span className="ad-cat-top">
                              <span>{name}</span>
                              <b>{n}</b>
                            </span>
                            <span className="ad-cat-bar" aria-hidden="true">
                              <i style={{ width: `${(n / maxCat) * 100}%` }} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </section>

                  <section className="ad-card">
                    <header className="ad-card-head">
                      <div>
                        <h2>Kesiapan data</h2>
                        <p className="ad-card-sub">Hanya yang bisa dibuktikan</p>
                      </div>
                    </header>
                    <div className="ad-card-body">
                      <div className="ad-meter">
                        <span className="ad-meter-top">
                          <span>Proyek resmi</span>
                          <b>
                            {official}/{PROJECTS.length}
                          </b>
                        </span>
                        <span className="ad-meter-bar" aria-hidden="true">
                          <i style={{ width: `${(official / PROJECTS.length) * 100}%` }} />
                        </span>
                      </div>
                      <div className="ad-meter">
                        <span className="ad-meter-top">
                          <span>Punya foto</span>
                          <b>
                            {withPhoto}/{PROJECTS.length}
                          </b>
                        </span>
                        <span className="ad-meter-bar" aria-hidden="true">
                          <i style={{ width: `${(withPhoto / PROJECTS.length) * 100}%` }} />
                        </span>
                      </div>
                      <p className="ad-honest">
                        Sertifikat 0 · Penghargaan 0 — belum ada bukti untuk diisi, jadi tetap
                        kosong.
                      </p>
                    </div>
                  </section>

                  <section className="ad-card">
                    <header className="ad-card-head">
                      <div>
                        <h2>Komentar</h2>
                        <p className="ad-card-sub">{comments.length} di perangkat ini</p>
                      </div>
                      <button type="button" className="ad-text-btn" onClick={() => go("comments")}>
                        Lihat
                        <IconArrow />
                      </button>
                    </header>
                    <div className="ad-card-body">
                      {comments.slice(0, 2).map((c, i) => (
                        <div className="ad-mini-comment" key={`${c.name}-${i}`}>
                          <span className="ad-mini-av">{(c.name || "?").charAt(0).toUpperCase()}</span>
                          <div>
                            <span className="ad-mini-head">
                              <strong>{c.name}</strong>
                              <small>{c.time || "baru"}</small>
                            </span>
                            <p>{c.text}</p>
                          </div>
                        </div>
                      ))}
                      {comments.length === 0 && <p className="ad-empty">Belum ada komentar.</p>}
                    </div>
                  </section>
                </aside>
              </div>
            </>
          )}

          {view === "projects" && (
            <>
              <section className="ad-page-head">
                <div>
                  <p className="ad-kicker">Koleksi</p>
                  <h1>Proyek</h1>
                  <p className="ad-lead">
                    {allProjects.length} item — {official} resmi, {PROJECTS.length - official - pending}{" "}
                    lokal, {draftCountAll} draf.
                  </p>
                </div>
                <div className="ad-hero-actions">
                  <button type="button" className="ad-btn ad-btn--dark" onClick={() => setFormOpen(true)}>
                    <IconPlus />
                    Tambah proyek
                  </button>
                  <button type="button" className="ad-btn ad-btn--ghost" onClick={exportJSON}>
                    <IconDownload />
                    Ekspor
                  </button>
                </div>
              </section>

              <p className="ad-banner">
                <IconShield />
                <span>
                  Halaman ini memantau data dari <code>data.ts</code>. Proyek baru disimpan
                  sebagai <strong>draf lokal</strong> di browser ini, belum mengubah situs publik.
                  Ekspor JSON untuk memindahkannya ke kode.
                </span>
              </p>

              <div className="ad-filters">
                <label className="ad-select">
                  <span className="ad-sr">Kategori</span>
                  <select value={cat} onChange={(e) => setCat(e.target.value)}>
                    <option value="all">Semua kategori</option>
                    {CATS.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </label>
                <span className="ad-filter-count">{filtered.length} hasil</span>
              </div>

              <section className="ad-card">
                <ProjectList
                  projects={filtered}
                  showHeader
                  onSelect={(p) => {
                    const draft = drafts.find((d) => d.id === (p as Draft).id);
                    setSelected({ project: p, draftId: draft?.id });
                  }}
                />
                {filtered.length === 0 && (
                  <p className="ad-empty ad-empty--big">
                    Tidak ada proyek yang cocok. Coba kata kunci atau kategori lain.
                  </p>
                )}
              </section>
            </>
          )}

          {view === "comments" && (
            <>
              <section className="ad-page-head">
                <div>
                  <p className="ad-kicker">Moderasi</p>
                  <h1>Komentar</h1>
                  <p className="ad-lead">
                    {comments.length} komentar demo tersimpan di browser ini. Tidak ada yang
                    dikirim ke server.
                  </p>
                </div>
                <div className="ad-hero-actions">
                  <button type="button" className="ad-btn ad-btn--ghost" onClick={resetComments}>
                    <IconReset />
                    Pulihkan contoh
                  </button>
                </div>
              </section>

              <p className="ad-banner">
                <IconChat />
                <span>
                  Komentar ini hanya ada di perangkatmu. Menghapus di sini tidak menghapus
                  komentar di browser pengunjung lain.
                </span>
              </p>

              <ul className="ad-comments">
                {comments.map((c, i) => (
                  <li className="ad-comment" key={`${c.name}-${i}`}>
                    <span className="ad-comment-av">
                      {c.avatar && c.avatar.startsWith("data:image/") ? (
                        <img src={c.avatar} alt={c.name} />
                      ) : (
                        (c.name || "?").charAt(0).toUpperCase()
                      )}
                    </span>
                    <div className="ad-comment-main">
                      <span className="ad-comment-head">
                        <strong>{c.name}</strong>
                        <small>{c.time || "baru"}</small>
                      </span>
                      <p>{c.text}</p>
                    </div>
                    <button
                      type="button"
                      className="ad-icon-btn ad-icon-btn--danger"
                      aria-label={`Hapus komentar dari ${c.name}`}
                      onClick={() => removeComment(i)}
                    >
                      <IconTrash />
                    </button>
                  </li>
                ))}
              </ul>
              {comments.length === 0 && (
                <p className="ad-empty ad-empty--big">
                  Semua komentar sudah dihapus. Pulihkan contoh kalau perlu.
                </p>
              )}
            </>
          )}

          {view === "settings" && (
            <>
              <section className="ad-page-head">
                <div>
                  <p className="ad-kicker">Konfigurasi</p>
                  <h1>Pengaturan</h1>
                  <p className="ad-lead">
                    Identitas, tautan, dan status integrasi. Semua nilai di sini nyata dan
                    dipakai situs publik.
                  </p>
                </div>
              </section>

              <div className="ad-settings">
                <section className="ad-card">
                  <header className="ad-card-head">
                    <div>
                      <h2>Identitas</h2>
                      <p className="ad-card-sub">Tampil di halaman publik</p>
                    </div>
                  </header>
                  <div className="ad-card-body">
                    {[
                      ["Nama", "Luky Irfandi"],
                      ["Peran", "Web Developer & IoT Engineer"],
                      ["Lokasi", "Malang, Jawa Timur"],
                      ["Sekolah", "SMKN 11 Kota Malang — SIJA"],
                      ["Email", "lukfanddyyy@gmail.com"],
                      ["WhatsApp", "+62 857-5597-0913"],
                    ].map(([label, value]) => (
                      <div className="ad-kv" key={label}>
                        <span>{label}</span>
                        <b>{value}</b>
                        <button
                          type="button"
                          className="ad-copy"
                          aria-label={`Salin ${label}`}
                          onClick={() => copy(value, label)}
                        >
                          <IconCopy />
                        </button>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="ad-card">
                  <header className="ad-card-head">
                    <div>
                      <h2>Tautan</h2>
                      <p className="ad-card-sub">Yang dibuka dari portofolio</p>
                    </div>
                  </header>
                  <div className="ad-card-body">
                    {[
                      ["Situs publik", "./", "internal"],
                      ["CV PDF", "./PORTOFOLIO-HRD.pdf", "internal"],
                      ["GitHub repo", "https://github.com/lukynwprjct/portofolio", "external"],
                      ["GitHub profil", "https://github.com/lukynwprjct", "external"],
                      ["Instagram", "https://instagram.com/lukyirfndi", "external"],
                      ["Login admin", "https://luxky.sija-smkn11malang.my.id/login.php", "external"],
                      ["WhatsApp", `https://wa.me/${WHATSAPP}`, "external"],
                    ].map(([label, href, kind]) => (
                      <div className="ad-link-row" key={label}>
                        <span>{label}</span>
                        <a
                          href={href}
                          target={kind === "external" ? "_blank" : undefined}
                          rel={kind === "external" ? "noopener noreferrer" : undefined}
                        >
                          {kind === "internal" ? "Buka" : "Kunjungi"}
                          <IconExternal />
                        </a>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="ad-card">
                  <header className="ad-card-head">
                    <div>
                      <h2>Status integrasi</h2>
                      <p className="ad-card-sub">Jujur, tanpa klaim berlebih</p>
                    </div>
                  </header>
                  <div className="ad-card-body">
                    {[
                      ["Data proyek", "Statis — data.ts", "warn"],
                      ["Komentar", "localStorage browser", "ok"],
                      ["Draf admin", "localStorage browser", "ok"],
                      ["Login", "Eksternal — login.php", "warn"],
                      ["Backend / CRUD", "Belum tersambung", "off"],
                    ].map(([label, value, tone]) => (
                      <div className="ad-status-row" key={label}>
                        <span>{label}</span>
                        <b className={`ad-dot ad-dot--${tone}`}>{value}</b>
                      </div>
                    ))}
                    <p className="ad-honest">
                      Halaman ini belum punya autentikasi sendiri dan tidak menyimpan data
                      sensitif. Jangan dibuka di perangkat bersama.
                    </p>
                  </div>
                </section>

                <section className="ad-card">
                  <header className="ad-card-head">
                    <div>
                      <h2>Data lokal</h2>
                      <p className="ad-card-sub">Yang bisa dilakukan sekarang</p>
                    </div>
                  </header>
                  <div className="ad-card-body">
                    <div className="ad-data-actions">
                      <button type="button" className="ad-btn ad-btn--ghost" onClick={exportJSON}>
                        <IconDownload />
                        Ekspor semua proyek
                      </button>
                      <button type="button" className="ad-btn ad-btn--ghost" onClick={resetComments}>
                        <IconReset />
                        Pulihkan komentar contoh
                      </button>
                      {drafts.length > 0 && (
                        <button
                          type="button"
                          className="ad-btn ad-btn--danger"
                          onClick={() => {
                            if (!window.confirm("Hapus semua draf lokal? Tindakan ini tidak bisa dibatalkan."))
                              return;
                            setDrafts([]);
                            writeJSON(DRAFT_STORE, []);
                            notify("Semua draf lokal dihapus");
                          }}
                        >
                          <IconTrash />
                          Hapus {drafts.length} draf
                        </button>
                      )}
                    </div>
                    <p className="ad-honest">
                      Menghapus data situs ini hanya membersihkan penyimpanan browser. Data
                      asli di <code>data.ts</code> tidak tersentuh.
                    </p>
                  </div>
                </section>
              </div>

              <footer className="ad-foot">
                <span>
                  Admin · v{VERSION} — {PROJECTS.length} proyek dasar
                </span>
                <a href="./" target="_blank" rel="noopener noreferrer">
                  Kembali ke portofolio
                  <IconArrow />
                </a>
              </footer>
            </>
          )}
        </div>
      </div>

      <ProjectPanel
        item={selected}
        onClose={() => setSelected(null)}
        onDelete={removeDraft}
        onCopy={(text) => copy(text, "JSON proyek")}
      />

      {formOpen && (
        <DraftForm
          onClose={() => setFormOpen(false)}
          onSubmit={saveDraft}
          categories={CATS}
        />
      )}

      {toast && (
        <div className="ad-toast" role="status">
          {toast}
        </div>
      )}
    </div>
  );
}

function ProjectList({
  projects,
  onSelect,
  showHeader = false,
}: {
  projects: Project[];
  onSelect: (p: Project) => void;
  showHeader?: boolean;
}) {
  return (
    <>
      {showHeader && (
        <div className="ad-list-head" aria-hidden="true">
          <span>Proyek</span>
          <span>Kategori</span>
          <span>Status</span>
          <span>Foto</span>
        </div>
      )}
      <ul className="ad-list">
        {projects.map((p, i) => (
          <li key={`${p.title}-${i}`}>
            <button type="button" className="ad-row" onClick={() => onSelect(p)}>
              <span className="ad-thumb">
                {p.img ? (
                  <img src={p.img} alt="" loading="lazy" />
                ) : (
                  <span aria-hidden="true">{p.title.charAt(0)}</span>
                )}
              </span>
              <span className="ad-row-main">
                <strong>{p.title}</strong>
                <small>{p.role}</small>
              </span>
              <span className="ad-cat">{p.cat}</span>
              <span className={`ad-badge ad-badge--${p.badge}`}>{BADGE_LABEL[p.badge]}</span>
              <span className="ad-photo">{p.img ? "Ada" : "—"}</span>
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

function ProjectPanel({
  item,
  onClose,
  onDelete,
  onCopy,
}: {
  item: Selected;
  onClose: () => void;
  onDelete: (id: string) => void;
  onCopy: (text: string) => void;
}) {
  const { panel, first } = useDialog(!!item, onClose);
  if (!item) return null;
  const { project, draftId } = item;

  return (
    <div
      className="ad-backdrop"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="ad-drawer"
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="ad-drawer-title"
      >
        <header className="ad-drawer-head">
          <div>
            <p className="ad-kicker">Detail proyek</p>
            <span className={`ad-badge ad-badge--${project.badge}`}>
              {BADGE_LABEL[project.badge]}
            </span>
          </div>
          <button
            type="button"
            className="ad-icon-btn"
            aria-label="Tutup detail"
            onClick={onClose}
            ref={first}
          >
            <IconClose />
          </button>
        </header>

        <div className={`ad-drawer-media ${project.img ? "" : "is-empty"}`}>
          {project.img ? (
            <img src={project.img} alt="" />
          ) : (
            <span aria-hidden="true">{project.title.charAt(0)}</span>
          )}
        </div>

        <h2 id="ad-drawer-title">{project.title}</h2>
        <p className="ad-drawer-role">{project.role}</p>
        <p className="ad-drawer-desc">{project.desc}</p>

        {project.tech.length > 0 && (
          <div className="ad-tags">
            {project.tech.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        )}

        <dl className="ad-meta">
          <div>
            <dt>Kategori</dt>
            <dd>{project.cat}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>{project.status}</dd>
          </div>
          <div>
            <dt>Foto</dt>
            <dd>{project.img ? "Ada" : "Belum ada"}</dd>
          </div>
          <div>
            <dt>Catatan</dt>
            <dd>{project.note || "—"}</dd>
          </div>
        </dl>

        <div className="ad-drawer-actions">
          <button
            type="button"
            className="ad-btn ad-btn--ghost"
            onClick={() => onCopy(JSON.stringify(project, null, 2))}
          >
            <IconCopy />
            Salin JSON
          </button>
          {draftId && (
            <button
              type="button"
              className="ad-btn ad-btn--danger"
              onClick={() => {
                if (window.confirm("Hapus draf lokal ini?")) onDelete(draftId);
              }}
            >
              <IconTrash />
              Hapus draf
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function DraftForm({
  onClose,
  onSubmit,
  categories,
}: {
  onClose: () => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  categories: string[];
}) {
  const { panel, first } = useDialog(true, onClose);

  return (
    <div
      className="ad-backdrop ad-backdrop--center"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="ad-modal"
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="ad-form-title"
      >
        <header className="ad-drawer-head">
          <div>
            <p className="ad-kicker">Draf lokal</p>
            <h2 id="ad-form-title">Tambah proyek</h2>
          </div>
          <button
            type="button"
            className="ad-icon-btn"
            aria-label="Tutup formulir"
            onClick={onClose}
            ref={first}
          >
            <IconClose />
          </button>
        </header>

        <p className="ad-form-note">
          Tersimpan hanya di browser ini. Tidak ada unggahan foto dan tidak ada perubahan
          pada situs publik sampai JSON-nya dimasukkan ke <code>data.ts</code>.
        </p>

        <form className="ad-form" onSubmit={onSubmit}>
          <label className="ad-field">
            <span>Judul proyek *</span>
            <input name="title" required autoComplete="off" placeholder="mis. Dashboard sensor air" />
          </label>
          <label className="ad-field">
            <span>Peran *</span>
            <input name="role" required autoComplete="off" placeholder="mis. IoT Developer" />
          </label>
          <div className="ad-form-row">
            <label className="ad-field">
              <span>Kategori</span>
              <select name="cat" defaultValue={categories[0]}>
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>
            <label className="ad-field">
              <span>Status</span>
              <input name="status" defaultValue="Draf lokal" />
            </label>
          </div>
          <label className="ad-field">
            <span>Deskripsi *</span>
            <textarea
              name="desc"
              required
              rows={4}
              placeholder="Masalah, solusi, dan hasil — hanya yang benar-benar dikerjakan."
            />
          </label>
          <label className="ad-field">
            <span>Teknologi</span>
            <input name="tech" placeholder="ESP32, MQTT, React (pisahkan dengan koma)" />
          </label>
          <label className="ad-field">
            <span>Catatan</span>
            <textarea name="note" rows={2} placeholder="Batas, sumber, atau hal yang belum terverifikasi." />
          </label>
          <div className="ad-form-actions">
            <button type="button" className="ad-btn ad-btn--ghost" onClick={onClose}>
              Batal
            </button>
            <button type="submit" className="ad-btn ad-btn--dark">
              <IconPlus />
              Simpan draf
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
