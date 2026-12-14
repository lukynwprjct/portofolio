import { PROJECTS, type Project } from "./data";

/**
 * Isi proyek bisa diubah dari /admin.html. Karena situs ini statis, hasil edit
 * disimpan di browser yang sama dan dipakai ulang saat halaman dimuat — bukan
 * basis data publik. Ekspor/salin ke data.ts untuk membuatnya permanen.
 */
export const CONTENT_KEY = "luxky-content-v1";

type Stored = { projects: Project[]; updatedAt: string };

const BADGES = new Set(["official", "local", "draft"]);

function isProject(value: unknown): value is Project {
  if (!value || typeof value !== "object") return false;
  const p = value as Record<string, unknown>;
  return (
    typeof p.title === "string" &&
    typeof p.role === "string" &&
    typeof p.cat === "string" &&
    typeof p.desc === "string" &&
    typeof p.status === "string" &&
    typeof p.note === "string" &&
    typeof p.badge === "string" &&
    BADGES.has(p.badge) &&
    (p.img === null || typeof p.img === "string") &&
    Array.isArray(p.tech) &&
    p.tech.every((t) => typeof t === "string")
  );
}

export function readLocalProjects(): Project[] | null {
  try {
    const raw = localStorage.getItem(CONTENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<Stored>;
    if (!Array.isArray(parsed.projects)) return null;
    if (!parsed.projects.every(isProject)) return null;
    return parsed.projects;
  } catch {
    return null;
  }
}

export function writeLocalProjects(projects: Project[]): boolean {
  try {
    const payload: Stored = { projects, updatedAt: new Date().toISOString() };
    localStorage.setItem(CONTENT_KEY, JSON.stringify(payload));
    return true;
  } catch {
    return false;
  }
}

export function clearLocalProjects() {
  try {
    localStorage.removeItem(CONTENT_KEY);
  } catch {
    /* blocked storage: nothing to clear */
  }
}

export function isLocalContentActive(): boolean {
  try {
    return !!localStorage.getItem(CONTENT_KEY);
  } catch {
    return false;
  }
}

/** Ganti isi array PROJECTS di tempat, supaya semua komponen ikut. */
export function applyLocalContent(): boolean {
  const projects = readLocalProjects();
  if (!projects) return false;
  PROJECTS.splice(0, PROJECTS.length, ...projects);
  return true;
}
