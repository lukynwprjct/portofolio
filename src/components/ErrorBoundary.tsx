import { Component, type ErrorInfo, type ReactNode } from "react";

type Props = { children: ReactNode };
type State = { error: Error | null };

/**
 * Last line of defence. Without a boundary, one thrown render error unmounts
 * the whole tree and leaves a blank page — which is exactly what a portfolio
 * cannot afford. This keeps a readable way out instead.
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("[portofolio] render error", error, info.componentStack);
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <main className="crash-fallback" role="alert">
        <p className="crash-kicker">Portofolio</p>
        <h1>Halaman ini gagal ditampilkan</h1>
        <p className="crash-text">
          Ada kesalahan di browser saat memuat portofolio. Muat ulang dulu; kalau tetap
          sama, kabari aku lewat WhatsApp dengan menyebut perangkat dan browser yang
          dipakai.
        </p>
        <div className="crash-actions">
          <button type="button" className="btn btn-primary" onClick={() => window.location.reload()}>
            Muat ulang
          </button>
          <a
            className="btn btn-ghost"
            href="https://wa.me/6285755970913?text=Halo%20Luky%2C%20portofolio%20di%20browser%20saya%20error."
            target="_blank"
            rel="noopener"
          >
            Lapor via WhatsApp
          </a>
        </div>
        <p className="crash-detail" aria-hidden="true">
          {this.state.error.message}
        </p>
      </main>
    );
  }
}
