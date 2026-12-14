import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { IMG } from "@/portfolio/assets";
import {
  PROJECTS,
  SEED_COMMENTS,
  WHATSAPP,
  type CommentItem,
  type Project,
} from "@/portfolio/data";
import {
  clearLocalProjects,
  isLocalContentActive,
  readLocalProjects,
  writeLocalProjects,
} from "@/portfolio/content";
import {
  IconArrow,
  IconBell,
  IconChat,
  IconClose,
  IconCopy,
  IconDown,
  IconDownload,
  IconEdit,
  IconExit,
  IconExternal,
  IconEye,
  IconFolder,
  IconGear,
  IconMenu,
  IconPlus,
  IconReset,
  IconSearch,
  IconShield,
  IconTrash,
  IconUp,
} from "./icons";
import "./admin.css";

const COMMENT_STORE = "luxky-comments-demo";
const VERSION = "8.2.0";

type View = "projects" | "comments" | "settings";
type Editing = { index: number | null } | null;

const VIEW_LABEL: Record<View, string> = {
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

const IMAGE_CHOICES = [
  { label: "Esports", src: IMG.esports },
  { label: "KOPI LOYO", src: IMG.kopiLoyo },
  { label: "UMKM", src: IMG.umkm },
  { label: "3D Printing", src: IMG.print3d },
  { label: "Radio", src: IMG.radio },
  { label: "Smart Farming", src: IMG.smartfarm },
  { label: "Lithophane", src: IMG.lithophane },
];

const TODAY = new Date().toLocaleDateString("id-ID", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

function readComments(): CommentItem[] {
  try {
    const raw = localStorage.getItem(COMMENT_STORE);
    if (!raw) return SEED_COMMENTS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : SEED_COMMENTS;
  } catch {
    return SEED_COMMENTS;
  }
}

function writeComments(comments: CommentItem[]) {
  try {
    localStorage.setItem(COMMENT_STORE, JSON.stringify(comments));
  } catch {
    /* blocked storage only costs the prototype its memory */
  }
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
  const [view, setView] = useState<View>("projects");
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("all");
  const [projects, setProjects] = useState<Project[]>(() => readLocalProjects() ?? PROJECTS);
  const [localActive, setLocalActive] = useState<boolean>(() => isLocalContentActive());
  const [comments, setComments] = useState<CommentItem[]>(readComments);
  const [editing, setEditing] = useState<Editing>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | undefined>(undefined);

  const notify = (message: string) => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2800);
  };

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  const official = projects.filter((p) => p.badge === "official").length;
  const withPhoto = projects.filter((p) => p.img).length;
  const draft = projects.filter((p) => p.badge === "draft").length;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects
      .map((project, index) => ({ project, index }))
      .filter(({ project }) => {
        if (cat !== "all" && project.cat !== cat) return false;
        if (!q) return true;
        const haystack = [
          project.title,
          project.role,
          project.cat,
          project.desc,
          project.note,
          ...project.tech,
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      });
  }, [projects, cat, query]);

  const go = (next: View) => {
    setView(next);
    setMenuOpen(false);
    if (next !== "projects") setQuery("");
    window.scrollTo(0, 0);
  };

  const changeQuery = (value: string) => {
    setQuery(value);
    if (value && view !== "projects") setView("projects");
  };

  const persist = (next: Project[]) => {
    const saved = writeLocalProjects(next);
    setProjects(next);
    if (saved) setLocalActive(true);
    else notify("Browser memblokir penyimpanan — perubahan hanya untuk sesi ini");
  };

  const saveProject = (project: Project, index: number | null) => {
    const next =
      index === null
        ? [...projects, project]
        : projects.map((p, i) => (i === index ? project : p));
    persist(next);
    setEditing(null);
    notify(index === null ? "Proyek ditambahkan" : "Perubahan disimpan di browser ini");
  };

  const removeProject = (index: number) => {
    if (projects.length <= 1) {
      notify("Minimal satu proyek harus tersisa");
      return;
    }
    if (!window.confirm(`Hapus "${projects[index].title}"?`)) return;
    persist(projects.filter((_, i) => i !== index));
    setEditing(null);
    notify("Proyek dihapus dari salinan lokal");
  };

  const moveProject = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= projects.length) return;
    const next = [...projects];
    [next[index], next[target]] = [next[target], next[index]];
    persist(next);
    notify(direction < 0 ? "Proyek digeser ke atas" : "Proyek digeser ke bawah");
  };

  const copy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      notify(`${label} disalin`);
    } catch {
      notify("Browser menolak akses clipboard");
    }
  };

  const copyDataTs = () =>
    copy(
      `export const PROJECTS: Project[] = ${JSON.stringify(projects, null, 2)};\n`,
      "Isi data.ts",
    );

  const exportJSON = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      note: "Hasil kontrol dari /admin.html. Tempel ke data.ts agar permanen.",
      projects,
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

  const resetAll = () => {
    if (!window.confirm("Buang semua perubahan lokal dan kembali ke data.ts?")) return;
    clearLocalProjects();
    setProjects(PROJECTS.slice());
    setLocalActive(false);
    setEditing(null);
    notify("Kembali ke data.ts");
  };

  const removeComment = (index: number) => {
    const next = comments.filter((_, i) => i !== index);
    setComments(next);
    writeComments(next);
    notify("Komentar dihapus dari perangkat ini");
  };

  const resetComments = () => {
    setComments(SEED_COMMENTS);
    writeComments(SEED_COMMENTS);
    notify("Komentar contoh dipulihkan");
  };

  const initialProject = editing?.index != null ? (projects[editing.index] ?? null) : null;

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

        <p className="ad-side-label">Kontrol konten</p>
        <nav className="ad-nav" aria-label="Navigasi admin">
          <button
            type="button"
            className={view === "projects" ? "is-active" : ""}
            aria-current={view === "projects" ? "page" : undefined}
            onClick={() => go("projects")}
          >
            <IconFolder />
            Proyek
            <span className="ad-count">{projects.length}</span>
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
            Pratinjau hasil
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
                <button type="button" aria-label="Bersihkan pencarian" onClick={() => setQuery("")}>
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
          {view === "projects" && (
            <>
              <section className="ad-page-head">
                <div>
                  <p className="ad-kicker">Kontrol konten</p>
                  <h1>Proyek</h1>
                  <p className="ad-lead">
                    Ubah isi, urutkan, ganti foto, atau tambah proyek. Perubahan langsung
                    dipakai portofolio di browser ini saat dimuat ulang.
                  </p>
                </div>
                <div className="ad-hero-actions">
                  <a className="ad-btn ad-btn--ghost" href="./" target="_blank" rel="noopener noreferrer">
                    <IconEye />
                    Pratinjau
                  </a>
                  <button type="button" className="ad-btn ad-btn--ghost" onClick={exportJSON}>
                    <IconDownload />
                    Ekspor
                  </button>
                  <button
                    type="button"
                    className="ad-btn ad-btn--dark"
                    onClick={() => setEditing({ index: null })}
                  >
                    <IconPlus />
                    Tambah proyek
                  </button>
                </div>
              </section>

              <p className={`ad-banner ${localActive ? "ad-banner--live" : ""}`}>
                <IconShield />
                <span>
                  {localActive ? (
                    <>
                      <strong>Salinan lokal aktif.</strong> Perubahan terlihat di browser ini,
                      tetapi pengunjung lain masih melihat <code>data.ts</code>. Salin hasilnya
                      untuk dijadikan permanen.
                    </>
                  ) : (
                    <>
                      Data awal dari <code>data.ts</code>. Edit pertama membuat salinan lokal di
                      browser ini — data asli tidak langsung berubah.
                    </>
                  )}
                </span>
              </p>

              <div className="ad-summary">
                <span>
                  <b>{projects.length}</b> proyek
                </span>
                <span>
                  <b>{official}</b> resmi
                </span>
                <span>
                  <b>{withPhoto}</b> berfoto
                </span>
                <span>
                  <b>{draft}</b> draf
                </span>
                {localActive && (
                  <span className="ad-summary-live">
                    <i aria-hidden="true" />
                    mode lokal
                  </span>
                )}
              </div>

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
                <span className="ad-filter-count">
                  {filtered.length} dari {projects.length} proyek
                </span>
                <button type="button" className="ad-text-btn" onClick={copyDataTs}>
                  <IconCopy />
                  Salin data.ts
                </button>
              </div>

              <section className="ad-card">
                <header className="ad-card-head">
                  <div>
                    <h2>Daftar proyek</h2>
                    <p className="ad-card-sub">Klik satu baris untuk mengedit isinya.</p>
                  </div>
                </header>
                <ul className="ad-list">
                  {filtered.map(({ project, index }) => (
                    <li className="ad-row" key={`${project.title}-${index}`}>
                      <button
                        type="button"
                        className="ad-row-hit"
                        aria-label={`Edit ${project.title}`}
                        onClick={() => setEditing({ index })}
                      >
                        <span className="ad-thumb">
                          {project.img ? (
                            <img src={project.img} alt="" loading="lazy" />
                          ) : (
                            <span aria-hidden="true">{project.title.charAt(0)}</span>
                          )}
                        </span>
                        <span className="ad-row-main">
                          <strong>{project.title}</strong>
                          <small>{project.role}</small>
                        </span>
                        <span className="ad-cat">{project.cat}</span>
                        <span className={`ad-badge ad-badge--${project.badge}`}>
                          {BADGE_LABEL[project.badge]}
                        </span>
                      </button>

                      <div className="ad-row-actions">
                        <button
                          type="button"
                          className="ad-row-btn ad-reorder"
                          aria-label={`Naikkan ${project.title}`}
                          disabled={index === 0}
                          onClick={() => moveProject(index, -1)}
                        >
                          <IconUp />
                        </button>
                        <button
                          type="button"
                          className="ad-row-btn ad-reorder"
                          aria-label={`Turunkan ${project.title}`}
                          disabled={index === projects.length - 1}
                          onClick={() => moveProject(index, 1)}
                        >
                          <IconDown />
                        </button>
                        <button
                          type="button"
                          className="ad-row-btn"
                          aria-label={`Edit ${project.title}`}
                          onClick={() => setEditing({ index })}
                        >
                          <IconEdit />
                        </button>
                        <button
                          type="button"
                          className="ad-row-btn ad-row-btn--danger"
                          aria-label={`Hapus ${project.title}`}
                          onClick={() => removeProject(index)}
                        >
                          <IconTrash />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
                {filtered.length === 0 && (
                  <p className="ad-empty ad-empty--big">
                    Tidak ada proyek yang cocok. Ubah kata kunci atau kategori.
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
                    {comments.length} komentar demo di perangkat ini. Hapus yang tidak perlu
                    atau pulihkan contohnya.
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
                  Komentar hanya ada di browser ini dan tidak dikirim ke server. Menghapus di
                  sini tidak memengaruhi pengunjung lain.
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
                    Identitas, tautan, dan cara membawa hasil kontrol ke situs publik.
                  </p>
                </div>
              </section>

              <div className="ad-settings">
                <section className="ad-card">
                  <header className="ad-card-head">
                    <div>
                      <h2>Data proyek</h2>
                      <p className="ad-card-sub">
                        {localActive ? "Salinan lokal aktif" : "Masih memakai data.ts"}
                      </p>
                    </div>
                  </header>
                  <div className="ad-card-body">
                    <div className="ad-data-actions">
                      <button type="button" className="ad-btn ad-btn--ghost" onClick={copyDataTs}>
                        <IconCopy />
                        Salin data.ts
                      </button>
                      <button type="button" className="ad-btn ad-btn--ghost" onClick={exportJSON}>
                        <IconDownload />
                        Ekspor JSON
                      </button>
                      <a
                        className="ad-btn ad-btn--ghost"
                        href="./"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <IconEye />
                        Pratinjau situs
                      </a>
                      <button type="button" className="ad-btn ad-btn--danger" onClick={resetAll}>
                        <IconReset />
                        Reset ke data.ts
                      </button>
                    </div>
                    <p className="ad-honest">
                      Agar perubahan dilihat semua orang, isi hasil salinan harus masuk ke{" "}
                      <code>src/portfolio/data.ts</code> lalu di-commit. Reset hanya menghapus
                      salinan lokal.
                    </p>
                  </div>
                </section>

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
                      ["Konten", localActive ? "Salinan lokal" : "data.ts", localActive ? "ok" : "warn"],
                      ["Pratinjau", "Browser ini", "ok"],
                      ["Login", "Eksternal — login.php", "warn"],
                      ["Backend", "Belum tersambung", "off"],
                    ].map(([label, value, tone]) => (
                      <div className="ad-status-row" key={label}>
                        <span>{label}</span>
                        <b className={`ad-dot ad-dot--${tone}`}>{value}</b>
                      </div>
                    ))}
                    <p className="ad-honest">
                      Belum ada autentikasi. Jangan menyimpan data sensitif di salinan lokal,
                      dan jangan buka admin di perangkat bersama.
                    </p>
                  </div>
                </section>
              </div>

              <footer className="ad-foot">
                <span>
                  Admin · v{VERSION} — {projects.length} proyek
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

      {editing && (
        <ProjectForm
          key={editing.index ?? "new"}
          initial={initialProject}
          categories={CATS}
          onClose={() => setEditing(null)}
          onSubmit={(project) => saveProject(project, editing.index)}
          onDelete={editing.index != null ? () => removeProject(editing.index as number) : undefined}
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

function ProjectForm({
  initial,
  categories,
  onClose,
  onSubmit,
  onDelete,
}: {
  initial: Project | null;
  categories: string[];
  onClose: () => void;
  onSubmit: (project: Project) => void;
  onDelete?: () => void;
}) {
  const { panel, first } = useDialog(true, onClose);
  const [img, setImg] = useState<string | null>(initial?.img ?? null);
  const cats = useMemo(
    () => Array.from(new Set([...categories, ...(initial ? [initial.cat] : [])])),
    [categories, initial],
  );

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const fd = new FormData(event.currentTarget);
    const title = String(fd.get("title") ?? "").trim();
    const role = String(fd.get("role") ?? "").trim();
    const desc = String(fd.get("desc") ?? "").trim();
    if (!title || !role || !desc) return;
    const badgeRaw = String(fd.get("badge") ?? "draft");
    const badge: Project["badge"] =
      badgeRaw === "official" || badgeRaw === "local" ? badgeRaw : "draft";

    onSubmit({
      title,
      role,
      desc,
      cat: String(fd.get("cat") ?? cats[0]),
      status: String(fd.get("status") ?? "").trim() || "Draf lokal",
      note: String(fd.get("note") ?? "").trim(),
      tech: String(fd.get("tech") ?? "")
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      badge,
      img,
    });
  };

  return (
    <div
      className="ad-backdrop ad-backdrop--center"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="ad-modal ad-modal--wide"
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="ad-form-title"
      >
        <header className="ad-drawer-head">
          <div>
            <p className="ad-kicker">{initial ? "Edit proyek" : "Proyek baru"}</p>
            <h2 id="ad-form-title">{initial ? initial.title : "Tambah proyek"}</h2>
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
          Tersimpan sebagai salinan lokal. Tidak ada unggahan foto — pilih dari foto proyek
          yang sudah ada. Untuk publik, salin hasilnya ke <code>data.ts</code>.
        </p>

        <form className="ad-form" onSubmit={submit}>
          <div className="ad-form-row">
            <label className="ad-field">
              <span>Judul proyek *</span>
              <input
                name="title"
                required
                autoComplete="off"
                defaultValue={initial?.title ?? ""}
                placeholder="mis. Dashboard sensor air"
              />
            </label>
            <label className="ad-field">
              <span>Peran *</span>
              <input
                name="role"
                required
                autoComplete="off"
                defaultValue={initial?.role ?? ""}
                placeholder="mis. IoT Developer"
              />
            </label>
          </div>

          <div className="ad-form-row">
            <label className="ad-field">
              <span>Kategori</span>
              <select name="cat" defaultValue={initial?.cat ?? cats[0]}>
                {cats.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>
            <label className="ad-field">
              <span>Badge</span>
              <select name="badge" defaultValue={initial?.badge ?? "draft"}>
                <option value="official">Resmi</option>
                <option value="local">Lokal</option>
                <option value="draft">Draf</option>
              </select>
            </label>
          </div>

          <div className="ad-form-row">
            <label className="ad-field">
              <span>Status</span>
              <input name="status" defaultValue={initial?.status ?? "Draf lokal"} />
            </label>
            <label className="ad-field">
              <span>Teknologi</span>
              <input
                name="tech"
                defaultValue={initial?.tech.join(", ") ?? ""}
                placeholder="ESP32, MQTT, React"
              />
            </label>
          </div>

          <label className="ad-field">
            <span>Deskripsi *</span>
            <textarea
              name="desc"
              required
              rows={4}
              defaultValue={initial?.desc ?? ""}
              placeholder="Masalah, solusi, dan hasil — hanya yang benar-benar dikerjakan."
            />
          </label>

          <label className="ad-field">
            <span>Catatan</span>
            <textarea
              name="note"
              rows={2}
              defaultValue={initial?.note ?? ""}
              placeholder="Batas, sumber, atau hal yang belum terverifikasi."
            />
          </label>

          <div className="ad-field">
            <span>Foto</span>
            <div className="ad-image-picker">
              <button
                type="button"
                className={`ad-image-opt ${!img ? "is-selected" : ""}`}
                aria-pressed={!img}
                onClick={() => setImg(null)}
              >
                <span className="ad-image-none">Tanpa foto</span>
                <span>Kosong</span>
              </button>
              {IMAGE_CHOICES.map((choice) => (
                <button
                  key={choice.src}
                  type="button"
                  className={`ad-image-opt ${img === choice.src ? "is-selected" : ""}`}
                  aria-pressed={img === choice.src}
                  onClick={() => setImg(choice.src)}
                >
                  <img src={choice.src} alt="" />
                  <span>{choice.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="ad-form-actions">
            {onDelete && (
              <button type="button" className="ad-btn ad-btn--danger" onClick={onDelete}>
                <IconTrash />
                Hapus
              </button>
            )}
            <button type="button" className="ad-btn ad-btn--ghost" onClick={onClose}>
              Batal
            </button>
            <button type="submit" className="ad-btn ad-btn--dark">
              {initial ? <IconEdit /> : <IconPlus />}
              {initial ? "Simpan perubahan" : "Tambah proyek"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
