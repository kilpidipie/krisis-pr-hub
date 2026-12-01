import React, { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { ITERATIVE_PHASES } from '../data/crisisData';

const FAQ_ANSWERS = [
  {
    no: '01',
    question: 'Sumber Flowchart',
    answer:
      'Gunakan flowchart yang sudah dibuat kelompok sebelumnya (Pengelolaan Krisis Media Sosial), tidak perlu membuat alur program dari nol.',
  },
  {
    no: '02',
    question: 'Bentuk Sketsa / Mockup',
    answer:
      'Sketsa adalah rancangan tampilan layar aplikasi (wireframe / mockup / prototipe) yang menggambarkan letak menu, tombol, dan alur input.',
  },
  {
    no: '03',
    question: 'Media Pembuatan Sketsa',
    answer:
      'Boleh digambar di Canva, Figma, kertas, atau alat desain lainnya yang paling nyaman digunakan.',
  },
  {
    no: '04',
    question: 'Contoh Gambaran Pengerjaan',
    answer:
      'Mulai dari sketsa low-fidelity hitam-putih (perbandingan tata letak A/B) agar struktur fitur jelas sebelum masuk ke prototipe berwarna.',
  },
  {
    no: '05',
    question: 'Penerapan Siklus Iteratif',
    answer:
      'Pengembangan aplikasi berjalan bertahap dan berulang: Perencanaan → Kebutuhan → Desain → Implementasi → Uji Coba → Evaluasi → Perbaikan.',
  },
  {
    no: '06',
    question: 'Korelasi Flowchart dengan Aplikasi',
    answer:
      'Digitalisasi program kehumasan: setiap langkah SOP di flowchart diubah menjadi fitur kerja nyata di aplikasi manajemen krisis.',
  },
  {
    no: '07',
    question: 'Referensi Desain dari Pinterest',
    answer:
      'Boleh mencari inspirasi tata letak dashboard atau sketsa aplikasi di Pinterest, lalu disesuaikan dengan kebutuhan fitur di flowchart kelompok.',
  },
];

export const IterativeModelView: React.FC = () => {
  const [activePhaseIndex, setActivePhaseIndex] = useState(3); // Default to Analysis & Design (Sketsa)
  const activePhase = ITERATIVE_PHASES[activePhaseIndex];

  return (
    <div className="space-y-6">
      {/* Iterative Process Model Interactive Section */}
      <div className="bg-white border border-slate-200 rounded-lg p-5 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Penerapan Siklus Iteratif (Iterative Process Model)
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Klik setiap tahap siklus untuk melihat bagaimana aplikasi Pengelolaan Krisis Media Sosial dikembangkan secara bertahap dan berulang.
            </p>
          </div>
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 shrink-0">
            <RefreshCw className="w-3.5 h-3.5" />
            <span>8 Tahap Siklus</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Interactive Phase Selector List */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {ITERATIVE_PHASES.map((item, idx) => {
              const isSelected = idx === activePhaseIndex;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActivePhaseIndex(idx)}
                  className={`text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-slate-900 border-slate-900 text-white'
                      : 'bg-slate-50/70 border-slate-200 hover:border-slate-400 text-slate-900'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span
                      className={`font-mono-num font-semibold ${
                        isSelected ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {item.step}
                    </span>
                    <span
                      className={`text-[11px] ${
                        isSelected ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {item.phase}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-semibold">{item.indonesianTitle}</p>
                </button>
              );
            })}
          </div>

          {/* Selected Phase Detail */}
          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-lg p-5 space-y-4">
            <div className="text-xs text-slate-500 flex items-center gap-2">
              <span className="font-mono-num font-semibold text-slate-900">
                Tahap {activePhase.step}
              </span>
              <span aria-hidden="true">·</span>
              <span>{activePhase.phase}</span>
            </div>

            <h3 className="text-lg font-semibold text-slate-900">
              {activePhase.indonesianTitle}
            </h3>

            <div className="space-y-3 text-sm">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Aktivitas pada Proyek Pengelolaan Krisis
                </p>
                <p className="mt-1 text-slate-700 leading-relaxed">
                  {activePhase.activityInApp}
                </p>
              </div>
              <div className="pt-3 border-t border-slate-200">
                <p className="text-xs font-medium text-slate-500">Luaran (Output)</p>
                <p className="mt-1 text-slate-900 font-medium">
                  {activePhase.outputArtifact}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Ringkasan Jawaban 7 Poin Tugas Praktik */}
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200">
          <h3 className="text-sm font-semibold text-slate-900">
            Ringkasan Panduan Tugas Praktik (Poin 1–7)
          </h3>
        </div>
        <div className="divide-y divide-slate-200">
          {FAQ_ANSWERS.map((faq) => (
            <div key={faq.no} className="px-5 py-3.5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6">
              <div className="md:col-span-4 flex items-baseline gap-2.5">
                <span className="text-xs font-mono-num font-semibold text-slate-400">
                  {faq.no}
                </span>
                <span className="text-sm font-semibold text-slate-900">{faq.question}</span>
              </div>
              <p className="md:col-span-8 text-sm text-slate-600 leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
