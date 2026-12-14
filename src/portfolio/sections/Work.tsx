import { CERTS, AWARDS, PROJECTS, type TabKey } from "../data";
import { IMG } from "../assets";

export function Work({ onOpen }: { onOpen: (key: TabKey) => void }) {
  return (
    <section id="work" className="band-dark">
      <div className="container">
        <div className="sec-title reveal">
          <h2>Portfolio Archive</h2>
          <p>Pilih folder untuk melihat daftar proyek dan catatan verifikasi.</p>
        </div>
        <div className="folders">
          <button
            className="folder reveal"
            data-open="projects"
            aria-label="Buka folder Projects"
            onClick={() => onOpen("projects")}
          >
            <div className="folder-tab"></div>
            <div className="folder-body">
              <div className="folder-top-row">
                <span className="folder-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />
                  </svg>
                </span>
                <span className="folder-count">
                  <span id="countProjects">{PROJECTS.length}</span> Items
                </span>
              </div>
              <div className="folder-previews" aria-hidden="true">
                <div className="folder-prev-card">
                  <img src={IMG.smartfarm} alt="" loading="lazy" />
                </div>
                <div className="folder-prev-card">
                  <img src={IMG.umkm} alt="" loading="lazy" />
                </div>
                <div className="folder-prev-card">
                  <img src={IMG.print3d} alt="" loading="lazy" />
                </div>
              </div>
              <div className="folder-front">
                <div className="folder-bottom-row">
                  <div className="folder-meta">
                    <h3>Projects</h3>
                    <p>Web, IoT, kreatif &amp; bisnis</p>
                  </div>
                  <span className="folder-dots" aria-hidden="true">
                    •••
                  </span>
                </div>
              </div>
            </div>
          </button>

          <button
            className="folder reveal"
            data-open="certs"
            aria-label="Buka folder Certificates"
            onClick={() => onOpen("certs")}
          >
            <div className="folder-tab"></div>
            <div className="folder-body">
              <div className="folder-top-row">
                <span className="folder-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <circle cx="12" cy="9" r="6" />
                    <path d="M8.2 14 7 22l5-3 5 3-1.2-8" />
                  </svg>
                </span>
                <span className="folder-count">
                  <span id="countCerts">{CERTS.length}</span> Items
                </span>
              </div>
              <div className="folder-previews" aria-hidden="true">
                <div className="folder-prev-card empty-card">Belum ada data</div>
                <div className="folder-prev-card empty-card">Sertifikat kosong</div>
              </div>
              <div className="folder-front">
                <div className="folder-bottom-row">
                  <div className="folder-meta">
                    <h3>Certificates</h3>
                    <p>Menunggu verifikasi</p>
                  </div>
                  <span className="folder-dots" aria-hidden="true">
                    •••
                  </span>
                </div>
              </div>
            </div>
          </button>

          <button
            className="folder reveal"
            data-open="awards"
            aria-label="Buka folder Awards"
            onClick={() => onOpen("awards")}
          >
            <div className="folder-tab"></div>
            <div className="folder-body">
              <div className="folder-top-row">
                <span className="folder-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Z" />
                    <path d="M7 5H4v2a3 3 0 0 0 3 3M17 5h3v2a3 3 0 0 1-3 3" />
                  </svg>
                </span>
                <span className="folder-count">
                  <span id="countAwards">{AWARDS.length}</span> Items
                </span>
              </div>
              <div className="folder-previews" aria-hidden="true">
                <div className="folder-prev-card empty-card">Belum ada data</div>
                <div className="folder-prev-card empty-card">Penghargaan kosong</div>
              </div>
              <div className="folder-front">
                <div className="folder-bottom-row">
                  <div className="folder-meta">
                    <h3>Awards</h3>
                    <p>Menunggu verifikasi</p>
                  </div>
                  <span className="folder-dots" aria-hidden="true">
                    •••
                  </span>
                </div>
              </div>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
