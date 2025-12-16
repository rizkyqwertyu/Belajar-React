import { useState } from "react";
import { useNavigate } from "react-router-dom";
import InputField from "../components/InputField";
import { Button } from "../components/Button";
import { belajarApi } from "../services/belajarApi";

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      await belajarApi.login({ email, password });
      navigate("/", { replace: true });
    } catch (err) {
      setError(err.message || "Gagal masuk, coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="grid min-h-screen lg:grid-cols-2">
        <section className="hidden flex-col justify-center gap-8 bg-gradient-to-br from-indigo-700 via-purple-700 to-blue-500 px-10 text-white lg:flex">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
            Belajar API Program
          </p>
          <h1 className="text-4xl font-bold leading-tight">
            Masuk untuk mengelola eksperimen API dan pantau performa layanan
            Anda secara real-time.
          </h1>
          <ul className="space-y-3 text-white/80">
            <li>• SDK React siap pakai untuk proses autentikasi.</li>
            <li>• Dashboard interaktif dengan metrik utama harian.</li>
            <li>• Koleksi sandbox endpoint untuk eksplorasi.</li>
          </ul>
          <div className="rounded-3xl bg-white/15 p-6 text-sm text-white/80 backdrop-blur">
            <p className="font-semibold text-white">Belajar API Sandbox</p>
            <p>Gunakan akun yang sama untuk backend dan dokumentasi.</p>
          </div>
        </section>

        <section className="flex items-center justify-center px-6 py-12">
          <div className="w-full max-w-md rounded-3xl border border-white/5 bg-white/5 px-8 py-10 shadow-2xl shadow-indigo-900/20 backdrop-blur">
            <div className="mb-10 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-200">
                Masuk ke Belajar API
              </p>
              <h2 className="mt-3 text-3xl font-bold text-white">
                Dasbor Pengembang
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Pakai kredensial sandbox untuk mencoba fitur terbaru.
              </p>
            </div>

            <form className="flex flex-col gap-5" onSubmit={handleLogin}>
              {error ? (
                <div className="rounded-2xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                  {error}
                </div>
              ) : null}

              <InputField
                label="Email"
                type="email"
                value={email}
                onChange={setEmail}
                placeholder="dev@belajar.id"
                helperText="Gunakan email yang terdaftar di Belajar Platform."
                autoComplete="email"
                variant="dark"
                required
              />

              <InputField
                label="Password"
                type="password"
                value={password}
                onChange={setPassword}
                placeholder="******"
                helperText="Minimal 8 karakter."
                autoComplete="current-password"
                variant="dark"
                required
              />

              <div className="text-xs text-slate-400">
                Dengan masuk, Anda menyetujui kebijakan penggunaan sandbox.
              </div>

              <Button type="submit" loading={loading}>
                Masuk Dashboard
              </Button>

              <Button
                type="button"
                variant="ghost"
                onClick={() => navigate("/")}
              >
                Lihat Demo Tanpa Akun
              </Button>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
}
