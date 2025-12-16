const wait = (value, delay = 450) =>
  new Promise((resolve) => {
    setTimeout(() => resolve(value), delay);
  });

const randomDelay = () => 350 + Math.round(Math.random() * 400);

const MOCK_MODULES = [
  {
    id: "auth-api",
    title: "Authentication Service",
    description: "Kelola token OAuth & API key dengan aman.",
    progress: 72,
    method: "POST /v1/auth/token",
  },
  {
    id: "reporting",
    title: "Reporting",
    description: "Streaming data insight real-time untuk dashboard.",
    progress: 48,
    method: "GET /v1/reports/summary",
  },
  {
    id: "notification",
    title: "Notification Hub",
    description: "Kirim push dan email terjadwal hanya dengan 1 endpoint.",
    progress: 30,
    method: "POST /v1/notify",
  },
];

const MOCK_ANNOUNCEMENTS = [
  {
    id: "release-1",
    title: "SDK terbaru telah tersedia",
    detail: "Tambahkan `@belajar/sdk` untuk akses helper typed.",
    tag: "Update",
    time: "2 jam lalu",
  },
  {
    id: "release-2",
    title: "Latensi turun 32%",
    detail: "Region Jakarta kini aktif. Rekomendasi update base URL.",
    tag: "Infra",
    time: "Kemarin",
  },
  {
    id: "release-3",
    title: "Sandbox multi user",
    detail: "Undang tim untuk kolaborasi di lingkungan pengujian.",
    tag: "Beta",
    time: "3 hari lalu",
  },
];

const MOCK_QUICK_ACTIONS = [
  { id: "create-key", label: "Buat API Key", method: "POST /v1/keys" },
  { id: "monitoring", label: "Lihat Monitoring", method: "GET /v1/metrics" },
  { id: "docs", label: "Baca Dokumentasi", method: "GET /docs" },
];

class BelajarApi {
  constructor({ storageKey = "belajar_profile" } = {}) {
    this.storageKey = storageKey;
    this.listeners = new Set();
  }

  async login({ email, password }) {
    const normalizedEmail = email?.trim();
    if (!normalizedEmail || !password?.trim()) {
      throw new Error("Email dan password wajib diisi.");
    }

    await wait(null, randomDelay());
    const nameFromEmail = normalizedEmail.split("@")[0] || "Developer";
    const formattedName = nameFromEmail
      .split(/[._-]/)
      .filter(Boolean)
      .map((part) => part[0].toUpperCase() + part.slice(1))
      .join(" ");

    const profile = {
      name: formattedName || "Developer",
      email: normalizedEmail,
      plan: "Starter",
      avatar: nameFromEmail.slice(0, 2).toUpperCase(),
    };

    this.persistProfile(profile);

    return wait(
      {
        token: `demo-token-${this.generateToken()}`,
        user: profile,
        issuedAt: new Date().toISOString(),
      },
      180
    );
  }

  generateToken() {
    const globalCrypto =
      typeof globalThis !== "undefined" ? globalThis.crypto : undefined;
    if (globalCrypto?.randomUUID) {
      return globalCrypto.randomUUID();
    }
    return Math.random().toString(16).slice(2);
  }

  async getDashboardOverview() {
    await wait(null, randomDelay());
    return {
      modules: MOCK_MODULES,
      announcements: MOCK_ANNOUNCEMENTS,
      quickActions: MOCK_QUICK_ACTIONS,
      stats: {
        uptime: "99.98%",
        requestsToday: "184K",
        avgLatency: "132ms",
        errorRate: "0.14%",
      },
    };
  }

  getCachedProfile() {
    if (typeof window === "undefined") return null;
    const raw = window.sessionStorage.getItem(this.storageKey);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch (err) {
      console.error("Gagal membaca profile:", err);
      return null;
    }
  }

  persistProfile(profile) {
    if (typeof window === "undefined") return;
    window.sessionStorage.setItem(this.storageKey, JSON.stringify(profile));
    this.notifyAuthChange();
  }

  logout() {
    if (typeof window === "undefined") return;
    window.sessionStorage.removeItem(this.storageKey);
    this.notifyAuthChange();
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  notifyAuthChange() {
    const payload = this.getCachedProfile();
    this.listeners.forEach((listener) => {
      try {
        listener(payload);
      } catch (err) {
        console.error("Listener auth gagal:", err);
      }
    });
  }
}

export const belajarApi = new BelajarApi();
