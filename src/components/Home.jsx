import React from "react";

export function Home() {
  const cards = [
    {
      title: "Data Report",
      desc: "Lihat dan kelola laporan data terbaru.",
    },
    {
      title: "User Management",
      desc: "Kelola akun pengguna dan akses.",
    },
    {
      title: "Settings",
      desc: "Atur preferensi aplikasi dan konfigurasi.",
    },
  ];

  return (
    <div className="w-full min-h-screen bg-gray-100 p-6">
      <h2 className="text-2xl font-bold mb-6">Dashboard</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((item, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
            <p className="text-gray-600 mb-4">{item.desc}</p>

            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              Open
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
