import { useEffect, useState } from "react";
import { Navbar } from "../components/NavBar";
import { Button } from "../components/Button";
import { belajarApi } from "../services/belajarApi";

export default function HomePage() {
  const [profile, setProfile] = useState(() => belajarApi.getCachedProfile());
  const [dashboard, setDashboard] = useState({
    modules: [],
    announcements: [],
    quickActions: [],
    stats: null,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const unsubscribe = belajarApi.subscribe(setProfile);
    return unsubscribe;
  }, []);

  useEffect(() => {
    let isCancelled = false;
    setLoading(true);
    setError("");
    belajarApi
      .getDashboardOverview()
      .then((data) => {
        if (isCancelled) return;
        setDashboard(data);
      })
      .catch(() => {
        if (isCancelled) return;
        setError("Data dashboard gagal dimuat, coba segarkan halaman.");
      })
      .finally(() => {
        if (isCancelled) return;
        setLoading(false);
      });

    return () => {
      isCancelled = true;
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <main className="mx-auto max-w-6xl px-6 py-10">
        <section
          id="overview"
          className="grid gap-6 lg:grid-cols-[1.5fr,1fr] lg:items-stretch"
        >
          <div className="rounded-3xl bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-500 p-8 text-white shadow-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
              Control Center
            </p>
            <h1 className="mt-3 text-4xl font-bold leading-tight">
              Halo, {profile?.name || "Developer"}!
            </h1>
            <p className="mt-3 text-base text-white/80">
              Pantau performa API, buat key baru, dan pelajari best-practice
              integrasi dalam satu dashboard sederhana.
            </p>

            <div className="mt-8 grid gap-4 text-sm text-white/80 sm:grid-cols-2">
              {dashboard.stats ? (
                Object.entries(dashboard.stats).map(([label, value]) => (
                  <div
                    key={label}
                    className="rounded-2xl border border-white/30 bg-white/10 p-4 backdrop-blur"
                  >
                    <p className="text-xs uppercase tracking-[0.2em] text-white/60">
                      {label}
                    </p>
                    <p className="mt-2 text-2xl font-semibold text-white">
                      {value}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-white/70">
                  {loading ? "Memuat metrik..." : "Belum ada data metrik."}
                </p>
              )}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button className="w-auto px-6">Buat API Key</Button>
              <Button
                className="w-auto px-6"
                variant="secondary"
                onClick={() => window.open("https://react.dev/learn", "_blank")}
              >
                Dokumentasi React
              </Button>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                  Quick Actions
                </p>
                <h3 className="text-2xl font-semibold text-white">
                  Belajar API
                </h3>
              </div>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/70">
                Sandbox
              </span>
            </div>

            <ul className="mt-6 space-y-4 text-sm text-slate-200">
              {(dashboard.quickActions.length
                ? dashboard.quickActions
                : MOCK_FALLBACK_ACTIONS
              ).map((action) => (
                <li
                  key={action.id}
                  className="flex items-center justify-between rounded-2xl border border-white/10 px-4 py-3 hover:border-indigo-400/60 hover:bg-indigo-500/10"
                >
                  <div>
                    <p className="text-base font-semibold">{action.label}</p>
                    <p className="text-xs text-slate-400">{action.method}</p>
                  </div>
                  <span className="text-xs text-indigo-200">Invoke</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-2xl bg-gradient-to-r from-blue-500/30 to-indigo-600/30 p-5 text-sm text-slate-100">
              <p className="text-xs uppercase tracking-[0.3em] text-white/70">
                Versi API
              </p>
              <p className="mt-2 text-lg font-semibold">v1.7 sandbox</p>
              <p className="mt-1 text-white/80">
                Endpoint baru untuk webhook siap digunakan minggu ini.
              </p>
            </div>
          </div>
        </section>

        <section id="features" className="mt-14">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-500">
                Modul Aktif
              </p>
              <h2 className="mt-2 text-3xl font-bold text-white">
                Belajar API Modules
              </h2>
              <p className="text-sm text-slate-400">
                Fokus pada materi inti: auth, monitoring, dan automation.
              </p>
            </div>
            <Button className="w-auto px-6" variant="ghost">
              Tambah Modul
            </Button>
          </div>

          {error ? (
            <div className="mt-6 rounded-3xl border border-red-500/40 bg-red-500/10 px-5 py-4 text-sm text-red-200">
              {error}
            </div>
          ) : (
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {(loading ? Array.from({ length: 3 }) : dashboard.modules).map(
                (module, index) =>
                  module ? (
                    <ModuleCard key={module.id} module={module} />
                  ) : (
                    <SkeletonCard key={`skeleton-${index}`} />
                  )
              )}
            </div>
          )}
        </section>

        <section
          id="docs"
          className="mt-14 grid gap-6 lg:grid-cols-[1.4fr,1fr] lg:items-start"
        >
          <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-500">
                  Rilis & Update
                </p>
                <h3 className="mt-2 text-2xl font-bold text-white">
                  Timeline Belajar API
                </h3>
              </div>
              <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-white/70">
                Minggu ini
              </span>
            </div>

            <div className="mt-6 space-y-5">
              {(loading ? Array.from({ length: 3 }) : dashboard.announcements).map(
                (item, index) =>
                  item ? (
                    <AnnouncementCard key={item.id} item={item} />
                  ) : (
                    <SkeletonAnnouncement key={`announcement-${index}`} />
                  )
              )}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-900/50 p-8 text-sm text-slate-300">
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-500">
              Dokumentasi Singkat
            </p>
            <h3 className="mt-3 text-2xl font-bold text-white">Belajar API</h3>
            <p className="mt-3">
              Mulai dengan membuat API key, tetapkan environment, lalu uji dengan
              collection Postman yang telah kami sediakan.
            </p>
            <pre className="mt-6 rounded-2xl border border-white/10 bg-slate-950/70 p-4 text-xs text-indigo-200">
              {`curl -X POST https://sandbox.belajar.dev/v1/auth/token \\
-H "x-api-key: <API_KEY>" \\
-d '{"scope":"read:reports"}'`}
            </pre>
            <p className="mt-6 text-xs text-slate-500">
              Contoh permintaan di atas dapat dijalankan langsung di terminal
              Anda setelah login.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

const MOCK_FALLBACK_ACTIONS = [
  { id: "tmp-1", label: "Buat API Key", method: "POST /v1/keys" },
  { id: "tmp-2", label: "Lihat Monitoring", method: "GET /v1/metrics" },
  { id: "tmp-3", label: "Baca Dokumentasi", method: "GET /docs" },
];

function ModuleCard({ module }) {
  return (
    <article className="rounded-3xl border border-white/10 bg-slate-900/60 p-6 shadow-lg shadow-black/20">
      <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
        {module.method}
      </p>
      <h4 className="mt-3 text-xl font-semibold text-white">{module.title}</h4>
      <p className="mt-2 text-sm text-slate-400">{module.description}</p>
      <div className="mt-5">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>Progress</span>
          <span>{module.progress}%</span>
        </div>
        <div className="mt-2 h-2 rounded-full bg-white/10">
          <div
            className="h-2 rounded-full bg-gradient-to-r from-indigo-500 to-blue-400"
            style={{ width: `${module.progress}%` }}
          />
        </div>
      </div>
    </article>
  );
}

function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-3xl border border-white/10 bg-white/5 p-6">
      <div className="h-4 w-20 rounded bg-white/10" />
      <div className="mt-4 h-6 w-3/4 rounded bg-white/10" />
      <div className="mt-3 h-3 w-full rounded bg-white/10" />
      <div className="mt-6 h-2 rounded-full bg-white/10" />
    </div>
  );
}

function AnnouncementCard({ item }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
      <div className="flex items-center justify-between text-xs text-slate-400">
        <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] uppercase tracking-widest text-indigo-200">
          {item.tag}
        </span>
        <span>{item.time}</span>
      </div>
      <h4 className="mt-4 text-lg font-semibold text-white">{item.title}</h4>
      <p className="mt-2 text-sm text-slate-400">{item.detail}</p>
    </div>
  );
}

function SkeletonAnnouncement() {
  return (
    <div className="animate-pulse rounded-2xl border border-white/10 bg-white/5 p-5">
      <div className="h-4 w-28 rounded-full bg-white/10" />
      <div className="mt-4 h-5 w-1/2 rounded bg-white/10" />
      <div className="mt-2 h-3 w-full rounded bg-white/10" />
    </div>
  );
}
