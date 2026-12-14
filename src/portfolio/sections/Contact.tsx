import { useEffect, useRef, useState } from "react";
import { SEED_COMMENTS, WHATSAPP, type CommentItem } from "../data";

const STORE = "luxky-comments-demo";

type Avatar = { data: string; name: string };
import { IMG } from "../assets";

export function Contact() {
  const [comments, setComments] = useState<CommentItem[]>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE) || "null");
      if (Array.isArray(saved) && saved.length) return saved;
    } catch {
      /* corrupt or absent storage falls back to the seed */
    }
    return SEED_COMMENTS;
  });
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [avatar, setAvatar] = useState<Avatar | null>(null);
  const [avatarNote, setAvatarNote] = useState("Hanya preview lokal (maks. ~2MB)");
  const avatarInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORE, JSON.stringify(comments));
    } catch {
      /* a full or blocked store only costs the demo its memory */
    }
  }, [comments]);

  const pickAvatar = (file: File | undefined) => {
    if (!file) {
      setAvatar(null);
      setAvatarNote("Hanya preview lokal (maks. ~2MB)");
      return;
    }
    if (!file.type.startsWith("image/") || file.size > 2 * 1024 * 1024) {
      setAvatar(null);
      setAvatarNote("Pilih file gambar di bawah 2MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== "string") return;
      setAvatar({ data: reader.result, name: file.name });
      setAvatarNote(`${file.name} (preview lokal)`);
    };
    reader.readAsDataURL(file);
  };

  const submitComment = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const n = name.trim();
    const t = text.trim();
    if (!n || !t) return;
    setComments((list) => [{ name: n, text: t, time: "baru saja", avatar: avatar?.data ?? null }, ...list]);
    setName("");
    setText("");
    setAvatar(null);
    setAvatarNote("Hanya preview lokal (maks. ~2MB)");
    if (avatarInput.current) avatarInput.current.value = "";
  };

  /* The contact card does not send anything: it opens WhatsApp with the text
     filled in, which is the only honest thing a form with no backend can do. */
  const submitContact = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const n = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const msg = String(data.get("message") || "").trim();
    if (!n || !email || !msg) {
      const first = form.querySelector<HTMLElement>(
        !n ? "input[name=name]" : !email ? "input[name=email]" : "textarea[name=message]",
      );
      first?.focus();
      return;
    }
    const body = `Halo Luky, saya ${n} (${email}).\n\n${msg}`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(body)}`, "_blank", "noopener");
  };

  return (
    <section id="contact" className="band-soft" data-light="1">
      <div className="container">
        <div className="sec-title reveal">
          <h2>Contact Me</h2>
          <p>Terbuka untuk kolaborasi proyek web, IoT, dan desain.</p>
        </div>

        <div className="bento-grid">
          <div className="bento-col">
            <div className="bento-card reveal">
              <h3>Hubungi</h3>
              <p className="bento-sub">
                Ada yang mau didiskusikan? Isi pesan dan kirim langsung ke WhatsApp.
              </p>
              <form onSubmit={submitContact} noValidate>
                <div className="field">
                  <label htmlFor="cfName">Nama Anda</label>
                  <div className="input-ic">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                    <input
                      id="cfName"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Nama lengkap"
                      required
                    />
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="cfEmail">Email Anda</label>
                  <div className="input-ic">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="m3 7 9 6 9-6" />
                    </svg>
                    <input
                      id="cfEmail"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="nama@email.com"
                      required
                    />
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="cfMsg">Pesan Anda</label>
                  <div className="input-ic">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    </svg>
                    <textarea id="cfMsg" name="message" rows={4} placeholder="Tulis pesan..." required />
                  </div>
                </div>
                <button type="submit" className="btn btn-primary btn-full">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  >
                    <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z" />
                  </svg>
                  Kirim Pesan via WhatsApp
                </button>
                <p className="form-note">
                  Form ini membuka WhatsApp (+62 85755970913) dengan pesan terisi. Tidak ada data
                  dikirim ke server.
                </p>
              </form>
            </div>

            <div className="bento-card reveal">
              <h3>Find Me</h3>
              <p className="bento-sub">Terhubung lewat kanal berikut.</p>
              <div className="find-list">
                <a
                  className="find-row"
                  href={`https://wa.me/${WHATSAPP}`}
                  target="_blank"
                  rel="noopener"
                >
                  <span className="find-ic">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <path d="M21 11.5a8.5 8.5 0 0 1-12.3 7.6L3 21l1.9-5.7A8.5 8.5 0 1 1 21 11.5Z" />
                    </svg>
                  </span>
                  <span>WhatsApp · +62 85755970913</span>
                  <svg
                    className="ext"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <path d="M7 17 17 7M7 7h10v10" />
                  </svg>
                </a>
                <a className="find-row" href="mailto:lukfanddyyy@gmail.com">
                  <span className="find-ic">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="m3 7 9 6 9-6" />
                    </svg>
                  </span>
                  <span>Email · lukfanddyyy@gmail.com</span>
                  <svg
                    className="ext"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <path d="M7 17 17 7M7 7h10v10" />
                  </svg>
                </a>
                <a
                  className="find-row"
                  href="https://github.com/lukynwprjct"
                  target="_blank"
                  rel="noopener"
                >
                  <span className="find-ic">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-1-2.6c3-.3 6-1.5 6-6.5a5 5 0 0 0-1.4-3.5 4.6 4.6 0 0 0-.1-3.5s-1.1-.3-3.6 1.4a12.3 12.3 0 0 0-6.4 0C6.9 1.6 5.8 1.9 5.8 1.9a4.6 4.6 0 0 0-.1 3.5A5 5 0 0 0 4.3 9c0 5 3 6.2 6 6.5a3.4 3.4 0 0 0-1 2.6V22" />
                    </svg>
                  </span>
                  <span>GitHub · @lukynwprjct</span>
                  <svg
                    className="ext"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <path d="M7 17 17 7M7 7h10v10" />
                  </svg>
                </a>
                <a
                  className="find-row"
                  href="https://instagram.com/lukyirfndi"
                  target="_blank"
                  rel="noopener"
                >
                  <span className="find-ic">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <rect x="2" y="2" width="20" height="20" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <path d="M17.5 6.5h.01" />
                    </svg>
                  </span>
                  <span>Instagram · @lukyirfndi</span>
                  <svg
                    className="ext"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <path d="M7 17 17 7M7 7h10v10" />
                  </svg>
                </a>
              </div>
              <div className="find-photo">
                <img src={IMG.portraitCard} alt="Luky Irfandi" loading="lazy" />
              </div>
            </div>
          </div>

          <div className="bento-col">
            <div className="bento-card reveal">
              <span className="demo-badge">Demo Lokal — bukan komentar server</span>
              <h3>Tulis Komentar</h3>
              <p className="bento-sub">
                Tinggalkan catatan uji coba (tersimpan di browser via localStorage).
              </p>
              <form onSubmit={submitComment} noValidate>
                <div className="field">
                  <label htmlFor="cmName">Nama</label>
                  <div className="input-ic">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                    <input
                      id="cmName"
                      type="text"
                      placeholder="Nama kamu"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="cmText">Komentar</label>
                  <div className="input-ic">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    </svg>
                    <textarea
                      id="cmText"
                      rows={3}
                      placeholder="Tulis komentar..."
                      value={text}
                      onChange={(e) => setText(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="cmAvatar">Foto Profil (Opsional — Preview Lokal)</label>
                  <div className="upload-row">
                    <label className="upload-label" htmlFor="cmAvatar">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      >
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <polyline points="17 8 12 3 7 8" />
                        <line x1="12" y1="3" x2="12" y2="15" />
                      </svg>
                      Pilih Foto
                      <input
                        id="cmAvatar"
                        ref={avatarInput}
                        type="file"
                        accept="image/*"
                        onChange={(e) => pickAvatar(e.target.files?.[0])}
                      />
                    </label>
                    {avatar ? (
                      <img className="upload-prev show" src={avatar.data} alt="Preview foto profil" />
                    ) : (
                      <img className="upload-prev" alt="Preview foto profil" />
                    )}
                    <span className="upload-name">{avatarNote}</span>
                  </div>
                </div>
                <button type="submit" className="btn btn-primary btn-full">
                  Kirim Komentar
                </button>
                <p className="form-note">
                  Foto dan komentar hanya diproses &amp; disimpan secara lokal di browser ini, tidak
                  diunggah ke server.
                </p>
              </form>
            </div>

            <div className="bento-card reveal">
              <h3>
                Komentar (<span>{comments.length}</span>)
              </h3>
              <p className="bento-sub">Daftar komentar demo yang tersimpan di perangkat ini.</p>
              <div className="comment-list">
                {comments.map((c, i) => (
                  <div className="comment-item" key={`${c.name}-${i}`}>
                    <div className="comment-head">
                      <span className="comment-av">
                        {c.avatar && c.avatar.startsWith("data:image/") ? (
                          <img src={c.avatar} alt={c.name} />
                        ) : (
                          (c.name || "?").trim().charAt(0).toUpperCase()
                        )}
                      </span>
                      <span className="comment-name">{c.name}</span>
                      <span className="comment-time">{c.time || "baru"}</span>
                    </div>
                    <p className="comment-text">{c.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
