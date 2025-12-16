import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { belajarApi } from "../services/belajarApi";

const NAV_ITEMS = [
  { label: "Overview", href: "#overview" },
  { label: "Fitur", href: "#features" },
  { label: "Docs", href: "#docs" },
];

export function Navbar() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(() => belajarApi.getCachedProfile());

  useEffect(() => {
    const unsubscribe = belajarApi.subscribe(setProfile);
    return unsubscribe;
  }, []);

  const handleLogout = () => {
    belajarApi.logout();
    navigate("/login");
  };

  return (
    <header className="border-b border-white/5 bg-slate-950/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4 text-white">
        <Link to="/" className="flex items-center gap-3">
          <div className="rounded-2xl bg-indigo-500/20 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-indigo-200">
            Belajar API
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Platform React</p>
            <p className="text-xs text-slate-400">API & UI Starter Kit</p>
          </div>
        </Link>

        <ul className="hidden items-center gap-6 text-sm font-medium text-slate-300 md:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="rounded-full px-3 py-2 transition hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex flex-1 items-center justify-end gap-3">
          {profile ? (
            <>
              <div className="hidden items-center gap-3 rounded-2xl bg-white/5 px-3 py-2 backdrop-blur-sm md:flex">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500 text-sm font-semibold">
                  {(profile.avatar || profile.name || "BR").slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">
                    Halo, {profile.name}
                  </p>
                  <p className="text-xs text-slate-400">{profile.plan} Plan</p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="rounded-xl border border-white/20 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:bg-white/10"
              >
                Keluar
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => navigate("/login")}
                className="rounded-xl border border-white/20 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:bg-white/10"
              >
                Masuk
              </button>
              <Link
                to="/login"
                className="rounded-xl bg-indigo-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:bg-indigo-400"
              >
                Mulai Belajar
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
