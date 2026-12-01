import React, { useState } from 'react';
import { ArrowDown, ArrowRight, GitBranch } from 'lucide-react';
import { FLOWCHART_MAPPINGS, FlowchartStage } from '../data/crisisData';

export const FlowchartMappingView: React.FC = () => {
  const [selectedStage, setSelectedStage] = useState<FlowchartStage>('mention_sentimen');

  const selectedMapping =
    FLOWCHART_MAPPINGS.find((m) => m.id === selectedStage) ?? FLOWCHART_MAPPINGS[0];

  const renderNodeButton = (
    id: FlowchartStage,
    title: string,
    subtitle: string,
    variant: 'start' | 'io' | 'decision' | 'process'
  ) => {
    const isSelected = selectedStage === id;
    const baseStyle =
      'w-full text-left px-4 py-3 rounded-lg border transition-colors cursor-pointer';
    const variantStyle =
      variant === 'decision'
        ? isSelected
          ? 'bg-amber-50 border-amber-500 text-slate-900'
          : 'bg-amber-50/40 border-amber-200 hover:border-amber-400 text-slate-900'
        : variant === 'io'
          ? isSelected
            ? 'bg-indigo-50 border-indigo-500 text-slate-900'
            : 'bg-indigo-50/40 border-indigo-200 hover:border-indigo-400 text-slate-900'
          : isSelected
            ? 'bg-slate-900 border-slate-900 text-white'
            : 'bg-white border-slate-200 hover:border-slate-400 text-slate-900';

    return (
      <button
        type="button"
        onClick={() => setSelectedStage(id)}
        className={`${baseStyle} ${variantStyle}`}
      >
        <p className="text-xs font-semibold leading-snug">{title}</p>
        <p
          className={`mt-0.5 text-xs ${
            variant === 'process' && isSelected ? 'text-slate-300' : 'text-slate-500'
          }`}
        >
          {subtitle}
        </p>
      </button>
    );
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-lg p-5">
        <h2 className="text-base font-semibold text-slate-900">
          Korelasi Flowchart Kehumasan dengan Fitur Aplikasi
        </h2>
        <p className="mt-1 text-sm text-slate-600 max-w-3xl leading-relaxed">
          Flowchart kelompok yang sudah dibuat sebelumnya menjadi cetak biru (blueprint) alur kerja aplikasi. Setiap simbol proses, input, dan keputusan di bawah ini langsung diterjemahkan menjadi layar dan tombol di aplikasi Pengelolaan Krisis Media Sosial. Klik setiap blok untuk melihat korelasinya.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Interactive Flowchart Diagram */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-5 space-y-3">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <h3 className="text-sm font-semibold text-slate-900">
              Alur Flowchart: Pengelolaan Krisis Media Sosial
            </h3>
            <span className="text-xs text-slate-500">Klik blok untuk detail</span>
          </div>

          <div className="max-w-xl mx-auto space-y-2.5 pt-2">
            {/* START */}
            <div className="w-36 mx-auto text-center py-1.5 text-xs font-semibold text-red-800 bg-red-50 border border-red-200 rounded-full">
              START
            </div>
            <div className="flex justify-center">
              <ArrowDown className="w-4 h-4 text-slate-400" />
            </div>

            {/* 01 */}
            {renderNodeButton(
              'mention_sentimen',
              '01. Mention Sentimen',
              'Mention, Komentar, Tren',
              'io'
            )}
            <div className="flex justify-center">
              <ArrowDown className="w-4 h-4 text-slate-400" />
            </div>

            {/* 02 & 03 Branch */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
              <div className="sm:col-span-7">
                {renderNodeButton(
                  'indikasi_krisis',
                  '02. Indikasi krisis?',
                  'Keputusan Ya / Tidak',
                  'decision'
                )}
              </div>
              <div className="sm:col-span-1 flex justify-center">
                <ArrowRight className="w-4 h-4 text-slate-400 hidden sm:block" />
              </div>
              <div className="sm:col-span-4">
                {renderNodeButton(
                  'lanjut_monitoring',
                  '03. Tidak → Lanjut monitoring',
                  'Kembali pantau mention',
                  'process'
                )}
              </div>
            </div>

            <div className="flex justify-center">
              <ArrowDown className="w-4 h-4 text-slate-400" />
            </div>

            {/* 04 */}
            {renderNodeButton(
              'klasifikasi_level',
              '04. Klasifikasi level krisis',
              'Rendah / Sedang / Tinggi',
              'io'
            )}
            <div className="flex justify-center">
              <ArrowDown className="w-4 h-4 text-slate-400" />
            </div>

            {/* 05 Branch */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                {renderNodeButton(
                  'tim_krisis_aktif',
                  '05A. Krisis tinggi? Ya',
                  'Tim Krisis Aktif & Eskalasi ke atasan',
                  'process'
                )}
              </div>
              <div>
                {renderNodeButton(
                  'balas_via_admin',
                  '05B. Krisis tinggi? Tidak',
                  'Balas via admin (Respons cepat standar)',
                  'process'
                )}
              </div>
            </div>

            <div className="flex justify-center">
              <ArrowDown className="w-4 h-4 text-slate-400" />
            </div>

            {/* 06 */}
            {renderNodeButton(
              'rilis_pernyataan',
              '06. Rilis pernyataan resmi',
              'Fakta, empati, tindakan',
              'io'
            )}
            <div className="flex justify-center">
              <ArrowDown className="w-4 h-4 text-slate-400" />
            </div>

            {/* 07 */}
            {renderNodeButton(
              'pantau_respons',
              '07. Pantau Respons Publik',
              'Sentimen dan Jangkauan',
              'process'
            )}
            <div className="flex justify-center">
              <ArrowDown className="w-4 h-4 text-slate-400" />
            </div>

            {/* 08 & 09 Branch */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                {renderNodeButton(
                  'perbarui_respons',
                  '08. Krisis mereda? Tidak',
                  'Perbarui Respons & Kembali Memantau',
                  'process'
                )}
              </div>
              <div>
                {renderNodeButton(
                  'evaluasi_sop',
                  '09. Krisis mereda? Ya',
                  'Evaluasi dan Laporan (Pelajaran untuk SOP)',
                  'process'
                )}
              </div>
            </div>

            <div className="flex justify-center">
              <ArrowDown className="w-4 h-4 text-slate-400" />
            </div>
            <div className="w-36 mx-auto text-center py-1.5 text-xs font-semibold text-red-800 bg-red-50 border border-red-200 rounded-full">
              END
            </div>
          </div>
        </div>

        {/* Right: Detailed Translation Table / Card */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white border border-slate-200 rounded-lg p-5 space-y-4">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <GitBranch className="w-4 h-4 text-slate-700" />
              <span className="font-mono-num font-semibold text-slate-900">
                Tahap {selectedMapping.stepNumber}
              </span>
              <span aria-hidden="true">·</span>
              <span>{selectedMapping.symbolType}</span>
            </div>

            <div>
              <p className="text-xs font-medium text-slate-500">Langkah di Flowchart</p>
              <h3 className="mt-0.5 text-base font-semibold text-slate-900">
                {selectedMapping.flowchartLabel}
              </h3>
            </div>

            <div className="pt-3 border-t border-slate-200">
              <p className="text-xs font-medium text-slate-500">
                Implementasi di Aplikasi Humas
              </p>
              <p className="mt-0.5 text-sm font-semibold text-indigo-700">
                {selectedMapping.appFeature}
              </p>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                {selectedMapping.correlationExplanation}
              </p>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-200">
              <h4 className="text-xs font-semibold text-slate-900">
                Ringkasan Pemetaan Seluruh Tahap
              </h4>
            </div>
            <div className="divide-y divide-slate-200">
              {FLOWCHART_MAPPINGS.map((row) => (
                <button
                  key={row.id}
                  type="button"
                  onClick={() => setSelectedStage(row.id)}
                  className={`w-full text-left px-4 py-2.5 text-xs transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                    row.id === selectedStage ? 'bg-slate-50 font-semibold text-slate-900' : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <span className="truncate">
                    <span className="font-mono-num mr-2 text-slate-400">{row.stepNumber}</span>
                    {row.flowchartLabel}
                  </span>
                  <span className="text-slate-400 shrink-0">→</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
