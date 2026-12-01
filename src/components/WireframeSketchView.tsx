import React, { useState } from 'react';
import { Bell, Heart, Home, MessageSquare, Plus, Search, User } from 'lucide-react';

type WireframeScreen = 'screen_ab' | 'screen_klasifikasi' | 'screen_rilis' | 'screen_evaluasi';

export const WireframeSketchView: React.FC = () => {
  const [activeScreen, setActiveScreen] = useState<WireframeScreen>('screen_ab');

  return (
    <div className="space-y-6">
      {/* Intro Banner */}
      <div className="bg-white border border-slate-200 rounded-lg p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="max-w-3xl">
          <h2 className="text-base font-semibold text-slate-900">
            Sketsa / Low-Fidelity Wireframe Aplikasi Pengelolaan Krisis
          </h2>
          <p className="mt-1 text-sm text-slate-600 leading-relaxed">
            Sketsa low-fidelity fokus pada struktur tata letak, alur tombol, dan posisi informasi (hitam-putih sederhana tanpa warna dekoratif), seperti contoh gambar A & B. Sketsa ini dapat dibuat di Canva, Figma, kertas gambar, atau terinspirasi referensi dashboard dari Pinterest.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg w-fit overflow-x-auto shrink-0">
          {(
            [
              { id: 'screen_ab', label: '1. Beranda (A/B)' },
              { id: 'screen_klasifikasi', label: '2. Klasifikasi' },
              { id: 'screen_rilis', label: '3. Rilis Resmi' },
              { id: 'screen_evaluasi', label: '4. Evaluasi SOP' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveScreen(tab.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeScreen === tab.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Screen 1: A/B Low-Fidelity Mobile Wireframe matching reference #4 */}
      {activeScreen === 'screen_ab' && (
        <div className="bg-slate-600 rounded-lg p-6 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Wireframe A */}
            <div className="flex flex-col items-center space-y-4">
              <div className="w-10 h-10 rounded-full border-2 border-white text-white flex items-center justify-center text-sm font-semibold">
                A
              </div>
              <div className="w-full max-w-[320px] bg-white wireframe-grid wireframe-sketch-border p-4 space-y-4 text-slate-900 shadow-lg">
                {/* Header */}
                <div className="flex items-center justify-between pb-3 border-b-2 border-slate-800">
                  <div>
                    <p className="text-xs font-bold">Logo KrisisPR</p>
                    <p className="text-[11px] text-slate-600">Unit Humas</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Search className="w-4 h-4 stroke-[2.2]" />
                    <Bell className="w-4 h-4 stroke-[2.2]" />
                  </div>
                </div>

                {/* Categories / Platform Filter */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span>Platform & Tren</span>
                    <span>&gt;</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="border-2 border-slate-800 rounded-full px-2 py-1 text-[10px] font-semibold text-center bg-white">
                      X / Tren
                    </div>
                    <div className="border-2 border-slate-800 rounded-full px-2 py-1 text-[10px] font-semibold text-center bg-white">
                      TikTok
                    </div>
                    <div className="border-2 border-slate-800 rounded-full px-2 py-1 text-[10px] font-semibold text-center bg-white">
                      IG / News
                    </div>
                  </div>
                </div>

                {/* Mention Sentimen Grid */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span>Mention Sentimen Terbaru</span>
                    <span>&gt;</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { title: 'Isu Gangguan App', metric: '-78 Negatif' },
                      { title: 'Keluhan Kemasan', metric: '-34 Negatif' },
                      { title: 'Tanya Promo', metric: '+25 Netral' },
                      { title: 'Berita Kemitraan', metric: '+18 Positif' },
                    ].map((card) => (
                      <div
                        key={card.title}
                        className="border-2 border-slate-800 rounded-md bg-white overflow-hidden"
                      >
                        <div className="h-20 border-b-2 border-slate-800 p-2 flex justify-between items-start">
                          <span className="text-[10px] font-semibold leading-tight">
                            {card.title}
                          </span>
                          <Heart className="w-3.5 h-3.5 shrink-0" />
                        </div>
                        <div className="p-2 space-y-1">
                          <div className="h-1.5 w-4/5 bg-slate-800 rounded-xs" />
                          <div className="h-1.5 w-3/5 bg-slate-400 rounded-xs" />
                          <p className="text-[10px] font-bold pt-1 font-mono-num">
                            {card.metric}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Navigation */}
                <div className="pt-2 border-t-2 border-slate-800 flex items-center justify-around">
                  <Home className="w-4 h-4 stroke-[2.2]" />
                  <MessageSquare className="w-4 h-4 stroke-[2.2]" />
                  <div className="w-8 h-8 rounded-full border-2 border-slate-900 flex items-center justify-center bg-white">
                    <Plus className="w-4 h-4 stroke-[2.5]" />
                  </div>
                  <Bell className="w-4 h-4 stroke-[2.2]" />
                  <User className="w-4 h-4 stroke-[2.2]" />
                </div>
              </div>
              <p className="text-xs text-slate-200 text-center max-w-[300px]">
                <strong>Sketsa A (Model Grid):</strong> Cocok untuk memantau banyak mention lintas kanal secara cepat dalam kartu 2 kolom.
              </p>
            </div>

            {/* Wireframe B */}
            <div className="flex flex-col items-center space-y-4">
              <div className="w-10 h-10 rounded-full border-2 border-white text-white flex items-center justify-center text-sm font-semibold">
                B
              </div>
              <div className="w-full max-w-[320px] bg-white wireframe-grid wireframe-sketch-border p-4 space-y-4 text-slate-900 shadow-lg">
                {/* Header */}
                <div className="flex items-center justify-between pb-2">
                  <div>
                    <p className="text-xs font-bold">Logo KrisisPR</p>
                    <p className="text-[11px] text-slate-600">Unit Humas</p>
                  </div>
                  <Bell className="w-4 h-4 stroke-[2.2]" />
                </div>

                {/* Search Input */}
                <div className="border-2 border-slate-800 rounded-md px-3 py-1.5 flex items-center justify-between bg-white">
                  <span className="text-[11px] text-slate-500">Cari mention / tagar...</span>
                  <Search className="w-4 h-4 stroke-[2.2]" />
                </div>

                {/* Quick Filter Circles */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span>Level Krisis</span>
                    <span>&gt;</span>
                  </div>
                  <div className="grid grid-cols-4 gap-2 text-center">
                    {['Semua', 'Rendah', 'Sedang', 'Tinggi'].map((lvl) => (
                      <div key={lvl} className="flex flex-col items-center gap-1">
                        <div className="w-11 h-11 rounded-full border-2 border-slate-800 bg-white flex items-center justify-center text-[9px] font-bold">
                          {lvl}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Horizontal List Cards */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span>Prioritas Penanganan</span>
                    <span>&gt;</span>
                  </div>
                  <div className="space-y-2.5">
                    {[
                      { title: 'KR-01 · Gangguan Bayar', stat: 'Tinggi · 48.200 Reach' },
                      { title: 'KR-02 · Kemasan Penyok', stat: 'Sedang · 12.450 Reach' },
                    ].map((row) => (
                      <div
                        key={row.title}
                        className="border-2 border-slate-800 rounded-md bg-white grid grid-cols-12 overflow-hidden"
                      >
                        <div className="col-span-4 border-r-2 border-slate-800 p-2 flex items-start justify-between">
                          <span className="text-[9px] font-bold">Grafik</span>
                          <Heart className="w-3 h-3" />
                        </div>
                        <div className="col-span-8 p-2.5 space-y-1.5">
                          <p className="text-[11px] font-bold">{row.title}</p>
                          <div className="h-1.5 w-4/5 bg-slate-500 rounded-xs" />
                          <p className="text-[10px] font-mono-num font-bold">{row.stat}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Navigation */}
                <div className="pt-2 border-t-2 border-slate-800 flex items-center justify-around">
                  <Home className="w-4 h-4 stroke-[2.2]" />
                  <MessageSquare className="w-4 h-4 stroke-[2.2]" />
                  <div className="w-8 h-8 rounded-full border-2 border-slate-900 flex items-center justify-center bg-white">
                    <Plus className="w-4 h-4 stroke-[2.5]" />
                  </div>
                  <Bell className="w-4 h-4 stroke-[2.2]" />
                  <User className="w-4 h-4 stroke-[2.2]" />
                </div>
              </div>
              <p className="text-xs text-slate-200 text-center max-w-[300px]">
                <strong>Sketsa B (Model Daftar Prioritas):</strong> Menonjolkan kotak pencarian & kategori level krisis (Rendah, Sedang, Tinggi) di atas daftar isu.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Screen 2: Klasifikasi & Keputusan */}
      {activeScreen === 'screen_klasifikasi' && (
        <div className="bg-white border border-slate-200 rounded-lg p-6">
          <div className="max-w-md mx-auto wireframe-grid wireframe-sketch-border p-5 space-y-4 text-slate-900">
            <div className="flex items-center justify-between border-b-2 border-slate-800 pb-3">
              <span className="text-xs font-bold">&lt; Kembali</span>
              <span className="text-xs font-bold">Triage & Klasifikasi</span>
              <span className="text-xs font-mono-num">#KR-01</span>
            </div>

            <div className="border-2 border-slate-800 bg-white p-3 rounded-md space-y-2">
              <p className="text-xs font-bold">Detail Mention Masuk</p>
              <div className="h-2 w-full bg-slate-300 rounded-xs" />
              <div className="h-2 w-5/6 bg-slate-300 rounded-xs" />
              <p className="text-[11px] font-mono-num font-bold pt-1">
                Sentimen: -78 | Jangkauan: 48.200
              </p>
            </div>

            <div className="border-2 border-slate-800 bg-white p-3 rounded-md space-y-2">
              <p className="text-xs font-bold">Keputusan 1: Indikasi Krisis?</p>
              <div className="grid grid-cols-2 gap-2">
                <div className="border-2 border-slate-800 py-2 text-center text-xs font-bold">
                  Tidak (Monitoring)
                </div>
                <div className="border-2 border-slate-900 bg-slate-900 text-white py-2 text-center text-xs font-bold">
                  Ya (Klasifikasi)
                </div>
              </div>
            </div>

            <div className="border-2 border-slate-800 bg-white p-3 rounded-md space-y-2">
              <p className="text-xs font-bold">Pilih Level & Jalur Penanganan</p>
              <div className="space-y-2">
                <div className="border-2 border-slate-800 p-2 text-xs flex justify-between">
                  <span>Rendah / Sedang</span>
                  <span className="font-bold">→ Balas via Admin</span>
                </div>
                <div className="border-2 border-slate-900 bg-slate-100 p-2 text-xs flex justify-between font-bold">
                  <span>Tinggi (Darurat)</span>
                  <span>→ Tim Krisis & Eskalasi</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Screen 3: Form Rilis Pernyataan Resmi */}
      {activeScreen === 'screen_rilis' && (
        <div className="bg-white border border-slate-200 rounded-lg p-6">
          <div className="max-w-md mx-auto wireframe-grid wireframe-sketch-border p-5 space-y-4 text-slate-900">
            <div className="flex items-center justify-between border-b-2 border-slate-800 pb-3">
              <span className="text-xs font-bold">&lt; Detail Krisis</span>
              <span className="text-xs font-bold">Rilis Pernyataan Resmi</span>
              <span className="text-xs font-bold">Draft</span>
            </div>

            <div className="space-y-3">
              <div className="border-2 border-slate-800 bg-white p-3 rounded-md space-y-1.5">
                <p className="text-xs font-bold">1. Fakta (Apa yang terjadi)</p>
                <div className="h-10 border border-dashed border-slate-400 p-2 text-[10px] text-slate-500">
                  [Input teks kronologi terverifikasi...]
                </div>
              </div>

              <div className="border-2 border-slate-800 bg-white p-3 rounded-md space-y-1.5">
                <p className="text-xs font-bold">2. Empati (Kepedulian publik)</p>
                <div className="h-10 border border-dashed border-slate-400 p-2 text-[10px] text-slate-500">
                  [Input permohonan maaf & empati...]
                </div>
              </div>

              <div className="border-2 border-slate-800 bg-white p-3 rounded-md space-y-1.5">
                <p className="text-xs font-bold">3. Tindakan (Solusi nyata)</p>
                <div className="h-10 border border-dashed border-slate-400 p-2 text-[10px] text-slate-500">
                  [Input langkah perbaikan & batas waktu...]
                </div>
              </div>
            </div>

            <div className="border-2 border-slate-900 bg-slate-900 text-white py-2.5 text-center text-xs font-bold rounded-md">
              Publikasikan & Pantau Respons Publik
            </div>
          </div>
        </div>
      )}

      {/* Screen 4: Pantau Respons & Evaluasi SOP */}
      {activeScreen === 'screen_evaluasi' && (
        <div className="bg-white border border-slate-200 rounded-lg p-6">
          <div className="max-w-md mx-auto wireframe-grid wireframe-sketch-border p-5 space-y-4 text-slate-900">
            <div className="flex items-center justify-between border-b-2 border-slate-800 pb-3">
              <span className="text-xs font-bold">&lt; Rilis Resmi</span>
              <span className="text-xs font-bold">Pantau & Evaluasi SOP</span>
              <span className="text-xs font-bold">Laporan</span>
            </div>

            <div className="border-2 border-slate-800 bg-white p-3 rounded-md space-y-2">
              <p className="text-xs font-bold">Grafik Sentimen & Jangkauan Pasca-Rilis</p>
              <div className="h-20 border border-slate-300 flex items-end gap-2 p-2">
                <div className="w-1/5 h-4 bg-slate-300" />
                <div className="w-1/5 h-6 bg-slate-400" />
                <div className="w-1/5 h-10 bg-slate-600" />
                <div className="w-1/5 h-14 bg-slate-800" />
                <div className="w-1/5 h-16 bg-slate-900" />
              </div>
            </div>

            <div className="border-2 border-slate-800 bg-white p-3 rounded-md space-y-2">
              <p className="text-xs font-bold">Keputusan 2: Krisis Mereda?</p>
              <div className="grid grid-cols-2 gap-2">
                <div className="border-2 border-slate-800 py-2 text-center text-[11px] font-bold">
                  Tidak → Perbarui Respons
                </div>
                <div className="border-2 border-slate-900 bg-slate-900 text-white py-2 text-center text-[11px] font-bold">
                  Ya → Simpan ke SOP
                </div>
              </div>
            </div>

            <div className="border-2 border-slate-800 bg-white p-3 rounded-md space-y-1.5">
              <p className="text-xs font-bold">Catatan Pembelajaran SOP</p>
              <div className="h-12 border border-dashed border-slate-400 p-2 text-[10px] text-slate-500">
                [Ringkasan evaluasi untuk pembaruan SOP kehumasan...]
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
