import React, { useEffect, useState } from 'react';
import { CheckCircle2, Download, FileCheck, Save } from 'lucide-react';
import { CrisisCase, LEVEL_LABELS } from '../data/crisisData';

interface ReportsEvaluationViewProps {
  cases: CrisisCase[];
  selectedCaseId: string;
  onSelectCaseId: (id: string) => void;
  onUpdateCase: (updated: CrisisCase) => void;
}

export const ReportsEvaluationView: React.FC<ReportsEvaluationViewProps> = ({
  cases,
  selectedCaseId,
  onSelectCaseId,
  onUpdateCase,
}) => {
  const activeCase = cases.find((c) => c.id === selectedCaseId) ?? cases[0];
  const [evaluationNote, setEvaluationNote] = useState(activeCase?.sopLesson ?? '');
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (!activeCase) return;
    setEvaluationNote(activeCase.sopLesson);
    setSavedNotice(false);
  }, [activeCase?.id]);

  if (!activeCase) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-sm text-slate-600">
        Belum ada laporan krisis yang tersedia.
      </div>
    );
  }

  const sentimentImprovement = activeCase.negativePct - activeCase.afterNegativePct;
  const resolutionStatus =
    activeCase.stage === 'evaluasi_sop' || activeCase.krisisMereda === true
      ? 'Selesai & Terkendali'
      : activeCase.indikasiKrisis === false
        ? 'Non-Krisis (Monitoring)'
        : 'Sedang Ditangani';

  const handleSaveEvaluation = () => {
    onUpdateCase({
      ...activeCase,
      sopLesson: evaluationNote,
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  const handleDownloadReport = () => {
    const timelineLines = activeCase.escalationHistory
      .map((l) => `- [${l.time}] ${l.action} (${l.actor}): ${l.note}`)
      .join('\n');

    const content = `LAPORAN EVALUASI PENANGANAN KRISIS HUMAS
Krisis PR Hub — Sistem Monitoring dan Pengelolaan Krisis Humas
================================================================

ID Kasus           : ${activeCase.id}
Judul Isu          : ${activeCase.title}
Platform Sumber    : ${activeCase.platform} (${activeCase.author})
Level Krisis       : ${LEVEL_LABELS[activeCase.level]}
Penanggung Jawab   : ${activeCase.pic}
Status Penyelesaian: ${resolutionStatus}

1. PERKEMBANGAN SENTIMEN SEBELUM & SESUDAH PENANGANAN
- Sentimen Negatif Sebelum Penanganan : ${activeCase.negativePct}%
- Sentimen Negatif Sesudah Penanganan : ${activeCase.afterNegativePct}%
- Perubahan Sentimen Negatif          : ${sentimentImprovement >= 0 ? `Turun ${sentimentImprovement}%` : `Naik ${Math.abs(sentimentImprovement)}%`}
- Total Mention Terpantau             : ${activeCase.mentionVolume}
- Estimasi Jangkauan                  : ${activeCase.reach.toLocaleString('id-ID')}

2. RINGKASAN KRONOLOGI KRISIS
${timelineLines}

3. TINDAKAN & PERNYATAAN RESMI
- Aktivasi Tim Krisis : ${activeCase.crisisTeamActive ? 'Ya (Tim Krisis Aktif)' : 'Tidak (Penanganan Admin)'}
- Status Persetujuan  : ${activeCase.statement.approvalStatus}
- Status Publikasi    : ${activeCase.statement.publishStatus}${activeCase.statement.publishedAt ? ` (${activeCase.statement.publishedAt})` : ''}
- Judul Pernyataan    : ${activeCase.statement.title}
  * Fakta    : ${activeCase.statement.fakta}
  * Empati   : ${activeCase.statement.empati}
  * Tindakan : ${activeCase.statement.tindakan}
${activeCase.adminReply ? `- Balasan Cepat Admin : ${activeCase.adminReply}\n` : ''}
4. CATATAN EVALUASI & PEMBELAJARAN SOP
${evaluationNote || '(Belum ada catatan evaluasi tertulis)'}

================================================================
Catatan: Laporan ini dihasilkan dari simulasi demonstrasi Krisis PR Hub.
`;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Laporan-Evaluasi-${activeCase.id}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header Selector & Download Button */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-semibold text-slate-500">Pilih Kasus untuk Evaluasi</p>
          <div className="flex flex-wrap gap-2">
            {cases.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectCaseId(item.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                  item.id === activeCase.id
                    ? 'bg-[#172554] border-[#172554] text-white'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-400'
                }`}
              >
                <span className="font-mono-num">{item.id}</span> · {item.platform}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={handleDownloadReport}
          className="px-4 py-2.5 text-xs font-semibold text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-lg inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="w-4 h-4" />
          Unduh Laporan (.txt)
        </button>
      </div>

      {/* Ringkasan Status & Sentimen Sebelum/Sesudah */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#172554]">
              Status Penyelesaian & Dampak Sentimen
            </h2>
            <span
              className={`text-xs font-semibold px-2.5 py-1 rounded-md ${
                resolutionStatus === 'Selesai & Terkendali'
                  ? 'bg-[#14B8A6]/15 text-[#0F766E]'
                  : 'bg-[#F59E0B]/15 text-[#D97706]'
              }`}
            >
              {resolutionStatus}
            </span>
          </div>

          <div className="space-y-1 text-xs">
            <p className="font-semibold text-slate-900 text-sm">{activeCase.title}</p>
            <p className="text-slate-500">
              Level: {LEVEL_LABELS[activeCase.level]} · PJ: {activeCase.pic}
            </p>
          </div>

          <div className="space-y-3 pt-2 border-t border-slate-200">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-slate-600">Sentimen Negatif Sebelum Penanganan</span>
                <span className="font-mono-num font-semibold text-[#DC2626]">
                  {activeCase.negativePct}%
                </span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#DC2626] rounded-full"
                  style={{ width: `${activeCase.negativePct}%` }}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-slate-600">Sentimen Negatif Sesudah Penanganan</span>
                <span className="font-mono-num font-semibold text-[#14B8A6]">
                  {activeCase.afterNegativePct}%
                </span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#14B8A6] rounded-full"
                  style={{ width: `${activeCase.afterNegativePct}%` }}
                />
              </div>
            </div>

            <p className="text-xs text-slate-600 pt-1">
              Perubahan:{' '}
              <strong className="text-[#0F766E] font-mono-num">
                {sentimentImprovement >= 0
                  ? `Penurunan sentimen negatif sebesar ${sentimentImprovement}%`
                  : `Peningkatan ${Math.abs(sentimentImprovement)}%`}
              </strong>
            </p>
          </div>
        </div>

        {/* Ringkasan Kronologi Krisis */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 space-y-4">
          <h2 className="text-sm font-semibold text-[#172554]">
            Ringkasan Kronologi Krisis
          </h2>
          <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg overflow-hidden">
            {activeCase.escalationHistory.map((log) => (
              <div key={log.id} className="p-3.5 text-xs flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                <div className="space-y-0.5">
                  <p className="font-semibold text-[#172554]">{log.action}</p>
                  <p className="text-slate-600">{log.note}</p>
                  <p className="text-[11px] text-slate-400">Penanggung jawab: {log.actor}</p>
                </div>
                <span className="font-mono-num text-[11px] text-slate-500 whitespace-nowrap shrink-0">
                  {log.time}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tindakan yang Dilakukan & Catatan Evaluasi SOP */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-5 space-y-3">
          <h3 className="text-sm font-semibold text-[#172554] flex items-center gap-2">
            <FileCheck className="w-4 h-4 text-[#14B8A6]" />
            Tindakan yang Telah Dilakukan
          </h3>

          <div className="space-y-2.5 text-xs text-slate-700">
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
              <p className="font-semibold text-[#172554]">Status Tim & Respons</p>
              <p>
                Aktivasi Tim Krisis:{' '}
                <strong>{activeCase.crisisTeamActive ? 'Aktif & Dieskalasi' : 'Tidak (Via Admin)'}</strong>
              </p>
              {activeCase.adminReply && (
                <p className="text-slate-600">Balasan Admin: “{activeCase.adminReply}”</p>
              )}
            </div>

            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-1.5">
              <p className="font-semibold text-[#172554]">
                Pernyataan Resmi ({activeCase.statement.publishStatus})
              </p>
              <p className="font-medium text-slate-900">{activeCase.statement.title}</p>
              <p>
                <strong>Fakta:</strong> {activeCase.statement.fakta}
              </p>
              <p>
                <strong>Empati:</strong> {activeCase.statement.empati}
              </p>
              <p>
                <strong>Tindakan:</strong> {activeCase.statement.tindakan}
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-[#172554]">
              Catatan Evaluasi & Pembelajaran SOP
            </h3>
            {savedNotice && (
              <span className="text-xs font-medium text-[#0F766E] inline-flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Tersimpan
              </span>
            )}
          </div>
          <p className="text-xs text-slate-500">
            Dokumentasikan pelajaran penting dari krisis ini sebagai bahan pembaruan SOP kehumasan.
          </p>
          <textarea
            rows={6}
            value={evaluationNote}
            onChange={(e) => setEvaluationNote(e.target.value)}
            placeholder="Tuliskan evaluasi kecepatan respons, koordinasi tim, dan perbaikan SOP ke depan..."
            className="w-full p-3 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-[#7C3AED]"
          />
          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleSaveEvaluation}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#172554] hover:bg-[#1e3a8a] rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              Simpan Catatan Evaluasi
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
