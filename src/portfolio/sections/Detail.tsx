import { useRef, useState } from "react";
import { PROJECTS, TAB_META, badgeLabel, type TabKey } from "../data";

function Thumb({ img, title }: { img: string | null; title: string }) {
  const [broken, setBroken] = useState(false);
  if (img && !broken) {
    return <img src={img} alt={title} loading="lazy" onError={() => setBroken(true)} />;
  }
  return <div className="ph">Foto tidak tersedia</div>;
}

export function Detail({
  tab,
  onTab,
  onOpen,
}: {
  tab: TabKey;
  onTab: (key: TabKey) => void;
  onOpen: (index: number) => void;
}) {
  const carousel = useRef<HTMLDivElement>(null);
  const meta = TAB_META[tab];
  const empty = meta.data.length === 0;
  const tabs: { key: TabKey; label: string; icon: string }[] = [
    {
      key: "projects",
      label: "Projects",
      icon: "m8 9-4 3 4 3M16 9l4 3-4 3M13 5l-2 14",
    },
    { key: "certs", label: "Certificates", icon: "M8.2 14 7 22l5-3 5 3-1.2-8" },
    { key: "awards", label: "Awards", icon: "M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Z" },
  ];

  const slide = (dir: number) =>
    carousel.current?.scrollBy({ left: dir * 340, behavior: "smooth" });

  return (
    <section id="detail" className="band-light" data-light="1">
      <div className="container">
        <div className="detail-head-wrap">
          <span className="detail-watermark" aria-hidden="true">
            Portfolio
          </span>
          <div className="sec-title reveal">
            <h2 id="detailTitle">{meta.title}</h2>
            <p id="detailSub">{meta.sub}</p>
          </div>
        </div>

        <div className="seg-bar" role="tablist" aria-label="Kategori portfolio">
          {tabs.map((t) => (
            <button
              key={t.key}
              role="tab"
              aria-selected={tab === t.key}
              onClick={() => onTab(t.key)}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              >
                <path d={t.icon} />
              </svg>
              {t.label}
            </button>
          ))}
        </div>

        <div className="carousel-wrap reveal">
          <button className="car-nav car-prev" aria-label="Sebelumnya" onClick={() => slide(-1)}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            >
              <path d="M15 6l-6 6 6 6" />
            </svg>
          </button>
          <div className="carousel" role="list" aria-live="polite" ref={carousel} hidden={empty}>
            {meta.data.map((p) => (
              <article className="p-card" role="listitem" key={p.title}>
                <div className="p-thumb">
                  <Thumb img={p.img} title={p.title} />
                  <span className={`tag ${p.badge}`}>{badgeLabel[p.badge] || "Proyek"}</span>
                </div>
                <div className="p-body">
                  <h4>{p.title}</h4>
                  <p className="p-role">{p.role}</p>
                  <p className="p-desc">{p.desc}</p>
                  <button
                    className="p-more"
                    aria-label={`Detail ${p.title}`}
                    onClick={() => onOpen(PROJECTS.indexOf(p))}
                  >
                    Details
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </button>
                </div>
              </article>
            ))}
          </div>
          <button className="car-nav car-next" aria-label="Berikutnya" onClick={() => slide(1)}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            >
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>
        </div>
        <div className="empty-note" hidden={!empty}>
          {empty
            ? `${meta.sub} Daftar ini sengaja dibiarkan kosong daripada menampilkan data palsu.`
            : ""}
        </div>
      </div>
    </section>
  );
}
