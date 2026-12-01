import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  FileText,
  History,
  MessageSquare,
  RefreshCw,
  Save,
  Send,
  ShieldAlert,
  UserCheck,
} from 'lucide-react';
import {
  ApprovalStatus,
  CrisisCase,
  CrisisLevel,
  LEVEL_LABELS,
  STAGE_LABELS,
} from '../data/crisisData';
import { CrisisTimeline } from './CrisisTimeline';

interface CrisisHandlingViewProps {
  cases: CrisisCase[];
  selectedCaseId: string;
  onSelectCaseId: (id: string) => void;
  onUpdateCase: (updated: CrisisCase) => void;
  onOpenReportForCase: (id: string) => void;
}

function getCurrentTimeWIB(): string {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return `${hh}:${mm} WIB`;
}

export const CrisisHandlingView: React.FC<CrisisHandlingViewProps> = ({
  cases,
  selectedCaseId,
  onSelectCaseId,
  onUpdateCase,
  onOpenReportForCase,
}) => {
  const activeCase = cases.find((c) => c.id === selectedCaseId) ?? cases[0];

  const [picInput, setPicInput] = useState(activeCase?.pic ?? '');
  const [adminReplyInput, setAdminReplyInput] = useState(activeCase?.adminReply ?? '');
  const [newReasonInput, setNewReasonInput] = useState('');
  const [escalationNote, setEscalationNote] = useState('');

  // Official Statement Draft States
  const [stmtTitle, setStmtTitle] = useState(activeCase?.statement.title ?? '');
  const [stmtFakta, setStmtFakta] = useState(activeCase?.statement.fakta ?? '');
  const [stmtEmpati, setStmtEmpati] = useState(activeCase?.statement.empati ?? '');
  const [stmtTindakan, setStmtTindakan] = useState(activeCase?.statement.tindakan ?? '');
  const [publishChannel, setPublishChannel] = useState(
    activeCase?.statement.publishedChannel ?? 'Portal Resmi, X, Instagram'
  );
  const [feedbackNotice, setFeedbackNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!activeCase) return;
    setPicInput(activeCase.pic);
    setAdminReplyInput(
      activeCase.adminReply ??
        'Halo Kak, terima kasih atas masukannya. Tim kami telah mencatat laporan ini dan sedang melakukan pengecekan.'
    );
    setStmtTitle(activeCase.statement.title);
    setStmtFakta(activeCase.statement.fakta);
    setStmtEmpati(activeCase.statement.empati);
    setStmtTindakan(activeCase.statement.tindakan);
    setPublishChannel(
      activeCase.statement.publishedChannel ?? 'Portal Resmi, X, Instagram'
    );
    setFeedbackNotice(null);
  }, [activeCase?.id]);

  if (!activeCase) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-sm text-slate-600">
        Belum ada isu krisis yang tersedia untuk ditangani.
      </div>
    );
  }

  const showNotice = (msg: string) => {
    setFeedbackNotice(msg);
    setTimeout(() => setFeedbackNotice(null), 3500);
  };

  const appendLog = (
    target: CrisisCase,
    actor: string,
    action: string,
    note: string
  ) => ({
    id: `LOG-${Date.now().toString().slice(-4)}`,
    time: getCurrentTimeWIB(),
    actor,
    action,
    note,
  });

  const handleClassifyLevel = (level: CrisisLevel) => {
    const isHigh = level === 'tinggi';
    const nextStage = isHigh ? 'tim_krisis_aktif' : 'balas_via_admin';
    const nextStatus = isHigh
      ? 'Klasifikasi Tinggi — Siap Aktivasi Tim Krisis'
      : `Klasifikasi ${LEVEL_LABELS[level]} — Penanganan via Admin`;

    const defaultReasons =
      level === 'tinggi'
        ? [
            'Sentimen negatif tinggi dan berpotensi mengganggu reputasi lembaga secara luas.',
            'Memerlukan keterlibatan pimpinan humas dan tim krisis lintas divisi.',
          ]
        : level === 'sedang'
          ? [
              'Keluhan mulai menarik perhatian audiens namun masih terbatas pada satu topik.',
              'Dapat diredam melalui respons cepat admin dan klarifikasi terarah.',
            ]
          : [
              'Volume mention relatif rendah dan tidak menunjukkan eskalasi negatif luas.',
              'Cukup ditangani melalui jawaban standar admin media sosial.',
            ];

    onUpdateCase({
      ...activeCase,
      indikasiKrisis: true,
      level,
      stage: nextStage,
      handlingStatus: nextStatus,
      classificationReasons:
        activeCase.classificationReasons.length > 0
          ? activeCase.classificationReasons
          : defaultReasons,
      escalationHistory: [
        ...activeCase.escalationHistory,
        appendLog(
          activeCase,
          picInput || 'Analis Humas',
          `Klasifikasi Level ${LEVEL_LABELS[level]}`,
          `Level krisis ditetapkan menjadi ${LEVEL_LABELS[level]} sesuai indikator dampak.`
        ),
      ],
    });
    showNotice(`Klasifikasi krisis diperbarui ke level ${LEVEL_LABELS[level]}.`);
  };

  const handleMarkNonCrisis = () => {
    onUpdateCase({
      ...activeCase,
      indikasiKrisis: false,
      level: 'rendah',
      crisisTeamActive: false,
      stage: 'lanjut_monitoring',
      handlingStatus: 'Lanjut Monitoring (Tidak Ada Indikasi Krisis)',
      escalationHistory: [
        ...activeCase.escalationHistory,
        appendLog(
          activeCase,
          picInput || 'Analis Humas',
          'Triage: Tidak Ada Indikasi Krisis',
          'Sesuai flowchart, isu dialihkan ke jalur Lanjut Monitoring.'
        ),
      ],
    });
    showNotice('Isu ditandai non-krisis dan dikembalikan ke pemantauan reguler.');
  };

  const handleAddReason = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReasonInput.trim()) return;
    onUpdateCase({
      ...activeCase,
      classificationReasons: [...activeCase.classificationReasons, newReasonInput.trim()],
    });
    setNewReasonInput('');
    showNotice('Indikator pendukung klasifikasi ditambahkan.');
  };

  const handleActivateCrisisTeam = () => {
    const actor = picInput.trim() || 'Kepala Divisi Humas & Tim Krisis';
    const note =
      escalationNote.trim() ||
      'Tim Krisis diaktifkan dan dieskalasi ke atasan sesuai prosedur flowchart.';
    onUpdateCase({
      ...activeCase,
      indikasiKrisis: true,
      level: activeCase.level === 'belum_ditentukan' ? 'tinggi' : activeCase.level,
      crisisTeamActive: true,
      pic: actor,
      stage: 'rilis_pernyataan',
      handlingStatus: 'Tim Krisis Aktif — Penyusunan Pernyataan Resmi',
      escalationHistory: [
        ...activeCase.escalationHistory,
        appendLog(activeCase, actor, 'Aktifkan Tim Krisis & Eskalasi Atasan', note),
      ],
    });
    setEscalationNote('');
    showNotice('Tim Krisis berhasil diaktifkan dan tercatat pada riwayat eskalasi.');
  };

  const handleSendAdminReply = () => {
    const reply = adminReplyInput.trim();
    if (!reply) return;
    onUpdateCase({
      ...activeCase,
      adminReply: reply,
      pic: picInput.trim() || activeCase.pic,
      stage: 'rilis_pernyataan',
      handlingStatus: 'Balasan Admin Terkirim — Siap Pernyataan/Pantau',
      escalationHistory: [
        ...activeCase.escalationHistory,
        appendLog(
          activeCase,
          picInput.trim() || 'Admin Media Sosial',
          'Balas via Admin (Respons Cepat Standar)',
          `Admin mengirim respons cepat: "${reply.slice(0, 90)}..."`
        ),
      ],
    });
    showNotice('Balasan cepat admin disimpan dan tahap berlanjut ke Rilis Pernyataan.');
  };

  const handleSavePic = () => {
    if (!picInput.trim()) return;
    onUpdateCase({
      ...activeCase,
      pic: picInput.trim(),
      escalationHistory: [
        ...activeCase.escalationHistory,
        appendLog(
          activeCase,
          'Koordinator Humas',
          'Pembaruan Penanggung Jawab',
          `Penanggung jawab penanganan ditetapkan kepada ${picInput.trim()}.`
        ),
      ],
    });
    showNotice('Penanggung jawab penanganan diperbarui.');
  };

  const handleSaveStatementDraft = (nextApproval?: ApprovalStatus) => {
    const approval = nextApproval ?? activeCase.statement.approvalStatus;
    onUpdateCase({
      ...activeCase,
      statement: {
        ...activeCase.statement,
        title: stmtTitle,
        fakta: stmtFakta,
        empati: stmtEmpati,
        tindakan: stmtTindakan,
        approvalStatus: approval,
        updatedAt: getCurrentTimeWIB(),
      },
      escalationHistory: nextApproval
        ? [
            ...activeCase.escalationHistory,
            appendLog(
              activeCase,
              picInput || 'Tim Humas',
              `Status Persetujuan: ${approval}`,
              `Draft pernyataan resmi diperbarui dengan status persetujuan "${approval}".`
            ),
          ]
        : activeCase.escalationHistory,
    });
    showNotice(
      nextApproval
        ? `Status persetujuan pernyataan diubah menjadi "${approval}".`
        : 'Draft pernyataan resmi berhasil disimpan.'
    );
  };

  const handlePublishStatement = () => {
    const timeNow = getCurrentTimeWIB();
    onUpdateCase({
      ...activeCase,
      stage: 'pantau_respons',
      handlingStatus: 'Pernyataan Resmi Terpublikasi — Pantau Respons Publik',
      statement: {
        ...activeCase.statement,
        title: stmtTitle,
        fakta: stmtFakta,
        empati: stmtEmpati,
        tindakan: stmtTindakan,
        approvalStatus: 'Disetujui',
        publishStatus: 'Sudah Dipublikasikan',
        publishedChannel: publishChannel,
        publishedAt: timeNow,
        updatedAt: timeNow,
      },
      escalationHistory: [
        ...activeCase.escalationHistory,
        appendLog(
          activeCase,
          picInput || 'Pimpinan Humas',
          'Publikasi Pernyataan Resmi',
          `Pernyataan resmi dirilis melalui ${publishChannel} pada ${timeNow}.`
        ),
      ],
    });
    showNotice('Pernyataan resmi tercatat telah dipublikasikan. Memasuki pemantauan respons publik.');
  };

  const handleCrisisNotSubsided = () => {
    onUpdateCase({
      ...activeCase,
      krisisMereda: false,
      stage: 'perbarui_respons',
      handlingStatus: 'Krisis Belum Mereda — Perbarui Respons & Pantau Ulang',
      escalationHistory: [
        ...activeCase.escalationHistory,
        appendLog(
          activeCase,
          picInput || 'Tim Monitoring',
          'Krisis Belum Mereda (Loop Flowchart)',
          'Respons publik masih menunjukkan sentimen negatif tinggi. Kembali memperbarui pernyataan.'
        ),
      ],
    });
    showNotice('Status diperbarui: silakan revisi pernyataan resmi lalu pantau ulang.');
  };

  const handleCrisisResolved = () => {
    onUpdateCase({
      ...activeCase,
      krisisMereda: true,
      stage: 'evaluasi_sop',
      handlingStatus: 'Selesai & Dievaluasi (Krisis Mereda)',
      afterNegativePct: Math.max(8, Math.round(activeCase.negativePct * 0.35)),
      escalationHistory: [
        ...activeCase.escalationHistory,
        appendLog(
          activeCase,
          picInput || 'Tim Evaluasi Humas',
          'Krisis Mereda — Masuk Evaluasi & Laporan SOP',
          'Sentimen publik membaik. Kasus siap didokumentasikan pada halaman Evaluasi & Laporan.'
        ),
      ],
    });
    showNotice('Krisis ditandai mereda! Tahap 5 (Evaluasi) telah selesai.');
  };

  return (
    <div className="space-y-6">
      {/* Selector Isu Krisis */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-slate-500">Pilih Isu Krisis yang Ditangani</p>
          <div className="mt-1.5 flex flex-wrap gap-2">
            {cases.map((item) => {
              const isSelected = item.id === activeCase.id;
              const dotColor =
                item.level === 'tinggi'
                  ? 'bg-[#DC2626]'
                  : item.level === 'sedang'
                    ? 'bg-[#F59E0B]'
                    : 'bg-[#14B8A6]';
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectCaseId(item.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors inline-flex items-center gap-2 cursor-pointer ${
                    isSelected
                      ? 'bg-[#172554] border-[#172554] text-white'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-400'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${dotColor}`} />
                  <span className="font-mono-num">{item.id}</span>
                  <span className="hidden sm:inline truncate max-w-[180px]">{item.platform}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="text-right shrink-0">
          <p className="text-xs text-slate-500">Status Penanganan</p>
          <p className="text-xs font-semibold text-[#7C3AED] mt-0.5">
            {activeCase.handlingStatus}
          </p>
        </div>
      </div>

      {feedbackNotice && (
        <div className="bg-[#172554] text-white px-4 py-3 rounded-lg text-xs font-medium flex items-center justify-between">
          <span>{feedbackNotice}</span>
          <button
            type="button"
            onClick={() => setFeedbackNotice(null)}
            className="text-slate-300 hover:text-white cursor-pointer"
          >
            Tutup
          </button>
        </div>
      )}

      {/* 8. TIMELINE PENANGANAN KRISIS */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-semibold text-[#172554]">
              Timeline Penanganan Krisis ({activeCase.id})
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {activeCase.title} · Tahap flowchart saat ini: {STAGE_LABELS[activeCase.stage]}
            </p>
          </div>
          {activeCase.stage === 'evaluasi_sop' && (
            <button
              type="button"
              onClick={() => onOpenReportForCase(activeCase.id)}
              className="px-3.5 py-2 text-xs font-semibold text-white bg-[#14B8A6] hover:bg-[#0D9488] rounded-lg inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              Lihat Laporan Evaluasi
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
        <CrisisTimeline stage={activeCase.stage} />
      </div>

      {/* Grid Utama: Kiri (Klasifikasi + Eskalasi) | Kanan (Pernyataan Resmi + Evaluasi Keputusan) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* KOLOM KIRI */}
        <div className="xl:col-span-6 space-y-6">
          {/* 5. KLASIFIKASI KRISIS */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-sm font-semibold text-[#172554] flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-[#F59E0B]" />
                  Klasifikasi Level Krisis
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Tentukan indikasi awal dan level dampak krisis (Rendah / Sedang / Tinggi)
                </p>
              </div>
              <span
                className={`text-xs font-semibold px-2.5 py-1 rounded-md ${
                  activeCase.level === 'tinggi'
                    ? 'bg-[#DC2626]/10 text-[#DC2626]'
                    : activeCase.level === 'sedang'
                      ? 'bg-[#F59E0B]/15 text-[#D97706]'
                      : activeCase.level === 'rendah'
                        ? 'bg-[#14B8A6]/15 text-[#0F766E]'
                        : 'bg-slate-100 text-slate-600'
                }`}
              >
                Level: {LEVEL_LABELS[activeCase.level]}
              </span>
            </div>

            {/* Pilihan Klasifikasi */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <button
                type="button"
                onClick={handleMarkNonCrisis}
                className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                  activeCase.indikasiKrisis === false
                    ? 'bg-slate-800 border-slate-800 text-white'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                Non-Krisis
              </button>
              <button
                type="button"
                onClick={() => handleClassifyLevel('rendah')}
                className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                  activeCase.level === 'rendah' && activeCase.indikasiKrisis !== false
                    ? 'bg-[#14B8A6] border-[#14B8A6] text-white'
                    : 'bg-white border-[#14B8A6]/50 text-[#0F766E] hover:bg-[#14B8A6]/10'
                }`}
              >
                Rendah
              </button>
              <button
                type="button"
                onClick={() => handleClassifyLevel('sedang')}
                className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                  activeCase.level === 'sedang'
                    ? 'bg-[#F59E0B] border-[#F59E0B] text-white'
                    : 'bg-white border-[#F59E0B]/50 text-[#D97706] hover:bg-[#F59E0B]/10'
                }`}
              >
                Sedang
              </button>
              <button
                type="button"
                onClick={() => handleClassifyLevel('tinggi')}
                className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                  activeCase.level === 'tinggi'
                    ? 'bg-[#DC2626] border-[#DC2626] text-white'
                    : 'bg-white border-[#DC2626]/50 text-[#DC2626] hover:bg-[#DC2626]/10'
                }`}
              >
                Tinggi
              </button>
            </div>

            {/* Indikator & Alasan Pendukung */}
            <div className="pt-3 border-t border-slate-200 space-y-2.5">
              <p className="text-xs font-semibold text-slate-700">
                Alasan & Indikator Pendukung Klasifikasi
              </p>
              <ul className="space-y-1.5">
                {activeCase.classificationReasons.map((reason, idx) => (
                  <li
                    key={idx}
                    className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-md px-3 py-2"
                  >
                    {reason}
                  </li>
                ))}
              </ul>
              <form onSubmit={handleAddReason} className="flex gap-2 pt-1">
                <input
                  type="text"
                  value={newReasonInput}
                  onChange={(e) => setNewReasonInput(e.target.value)}
                  placeholder="Tambah alasan/indikator baru..."
                  className="flex-1 px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-md text-slate-900 focus:outline-none focus:border-[#7C3AED]"
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 text-xs font-medium text-[#172554] bg-slate-100 hover:bg-slate-200 rounded-md whitespace-nowrap cursor-pointer"
                >
                  Tambah Indikator
                </button>
              </form>
            </div>
          </div>

          {/* 6. ESKALASI DAN PENANGANAN KRISIS */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-sm font-semibold text-[#172554] flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-[#DC2626]" />
                  Eskalasi & Penanganan Krisis
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Sesuai flowchart: Krisis Tinggi mengaktifkan Tim Krisis; Rendah/Sedang dibalas via Admin
                </p>
              </div>
              <span
                className={`text-xs font-semibold px-2.5 py-1 rounded-md whitespace-nowrap ${
                  activeCase.crisisTeamActive
                    ? 'bg-[#DC2626] text-white'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                {activeCase.crisisTeamActive ? 'Tim Krisis Aktif' : 'Tim Krisis Siaga'}
              </span>
            </div>

            {/* Penanggung Jawab */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                <UserCheck className="w-3.5 h-3.5 text-[#7C3AED]" />
                Penanggung Jawab Penanganan
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={picInput}
                  onChange={(e) => setPicInput(e.target.value)}
                  className="flex-1 px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-[#7C3AED]"
                />
                <button
                  type="button"
                  onClick={handleSavePic}
                  className="px-3 py-2 text-xs font-medium text-[#172554] bg-slate-100 hover:bg-slate-200 rounded-lg whitespace-nowrap cursor-pointer"
                >
                  Simpan PJ
                </button>
              </div>
            </div>

            {/* Branch Actions sesuai Flowchart */}
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-3">
              <p className="text-xs font-semibold text-[#172554]">
                Jalur Tindakan Flowchart
              </p>

              {/* Jalur Krisis Tinggi: Aktifkan Tim Krisis */}
              <div className="space-y-2">
                <input
                  type="text"
                  value={escalationNote}
                  onChange={(e) => setEscalationNote(e.target.value)}
                  placeholder="Catatan eskalasi ke atasan / pimpinan divisi (opsional)..."
                  className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-md text-slate-900"
                />
                <button
                  type="button"
                  onClick={handleActivateCrisisTeam}
                  className="w-full px-4 py-2.5 text-xs font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] rounded-lg transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShieldAlert className="w-4 h-4" />
                  {activeCase.crisisTeamActive
                    ? 'Perbarui Eskalasi Tim Krisis ke Atasan'
                    : 'Aktifkan Tim Krisis & Eskalasi ke Atasan'}
                </button>
              </div>

              {/* Jalur Krisis Rendah/Sedang: Balas via Admin */}
              <div className="pt-3 border-t border-slate-200 space-y-2">
                <label className="text-xs font-medium text-slate-700 flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-[#14B8A6]" />
                  Alternatif Jalur Rendah/Sedang: Balas via Admin (Respons Cepat Standar)
                </label>
                <textarea
                  rows={2}
                  value={adminReplyInput}
                  onChange={(e) => setAdminReplyInput(e.target.value)}
                  className="w-full p-2.5 text-xs bg-white border border-slate-200 rounded-md text-slate-900"
                />
                <button
                  type="button"
                  onClick={handleSendAdminReply}
                  className="px-3.5 py-2 text-xs font-semibold text-white bg-[#172554] hover:bg-[#1e3a8a] rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  Kirim Respons Cepat Admin
                </button>
              </div>
            </div>

            {/* Riwayat Eskalasi */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-semibold text-[#172554] flex items-center gap-1.5">
                <History className="w-3.5 h-3.5 text-[#7C3AED]" />
                Riwayat Eskalasi & Aktivitas ({activeCase.escalationHistory.length})
              </h4>
              <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg overflow-hidden">
                {activeCase.escalationHistory.map((log) => (
                  <div key={log.id} className="p-3 bg-white text-xs space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-[#172554]">{log.action}</span>
                      <span className="font-mono-num text-[11px] text-slate-400">
                        {log.time}
                      </span>
                    </div>
                    <p className="text-slate-600">{log.note}</p>
                    <p className="text-[11px] text-slate-400">Oleh: {log.actor}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* KOLOM KANAN */}
        <div className="xl:col-span-6 space-y-6">
          {/* 7. PENGELOLAAN PERNYATAAN RESMI */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-slate-200">
              <div>
                <h3 className="text-sm font-semibold text-[#172554] flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#7C3AED]" />
                  Pengelolaan Pernyataan Resmi
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Struktur wajib sesuai flowchart: Fakta, Empati, dan Tindakan
                </p>
              </div>

              <div className="text-right text-[11px] space-y-1">
                <div>
                  Persetujuan:{' '}
                  <span
                    className={`font-semibold ${
                      activeCase.statement.approvalStatus === 'Disetujui'
                        ? 'text-[#0F766E]'
                        : activeCase.statement.approvalStatus === 'Menunggu Persetujuan'
                          ? 'text-[#D97706]'
                          : 'text-slate-600'
                    }`}
                  >
                    {activeCase.statement.approvalStatus}
                  </span>
                </div>
                <div>
                  Publikasi:{' '}
                  <span
                    className={`font-semibold ${
                      activeCase.statement.publishStatus === 'Sudah Dipublikasikan'
                        ? 'text-[#172554]'
                        : 'text-slate-500'
                    }`}
                  >
                    {activeCase.statement.publishStatus}
                    {activeCase.statement.publishedAt
                      ? ` (${activeCase.statement.publishedAt})`
                      : ''}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Judul Pernyataan Resmi
                </label>
                <input
                  type="text"
                  value={stmtTitle}
                  onChange={(e) => setStmtTitle(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-[#7C3AED]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  1. Fakta (Kronologi & data terverifikasi)
                </label>
                <textarea
                  rows={2}
                  value={stmtFakta}
                  onChange={(e) => setStmtFakta(e.target.value)}
                  className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-[#7C3AED]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  2. Empati (Kepedulian terhadap publik terdampak)
                </label>
                <textarea
                  rows={2}
                  value={stmtEmpati}
                  onChange={(e) => setStmtEmpati(e.target.value)}
                  className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-[#7C3AED]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  3. Tindakan (Solusi & langkah korektif)
                </label>
                <textarea
                  rows={2}
                  value={stmtTindakan}
                  onChange={(e) => setStmtTindakan(e.target.value)}
                  className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-[#7C3AED]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Kanal Publikasi Target
                </label>
                <input
                  type="text"
                  value={publishChannel}
                  onChange={(e) => setPublishChannel(e.target.value)}
                  placeholder="Contoh: Portal Resmi, X, Instagram, TikTok, Facebook"
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900"
                />
              </div>
            </div>

            {/* Tombol Aksi Pernyataan Resmi */}
            <div className="pt-2 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleSaveStatementDraft()}
                className="px-3.5 py-2 text-xs font-semibold text-[#172554] bg-slate-100 hover:bg-slate-200 rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                Simpan Draft
              </button>
              <button
                type="button"
                onClick={() => handleSaveStatementDraft('Menunggu Persetujuan')}
                className="px-3.5 py-2 text-xs font-semibold text-[#7C3AED] bg-[#7C3AED]/10 hover:bg-[#7C3AED]/20 rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Clock className="w-3.5 h-3.5" />
                Ajukan Persetujuan
              </button>
              <button
                type="button"
                onClick={() => handleSaveStatementDraft('Disetujui')}
                className="px-3.5 py-2 text-xs font-semibold text-[#0F766E] bg-[#14B8A6]/15 hover:bg-[#14B8A6]/25 rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                Tandai Disetujui
              </button>
              <button
                type="button"
                onClick={handlePublishStatement}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#172554] hover:bg-[#1e3a8a] rounded-lg inline-flex items-center gap-1.5 cursor-pointer ml-auto"
              >
                <Send className="w-3.5 h-3.5" />
                Catat Publikasi & Pantau
              </button>
            </div>
          </div>

          {/* PANTAU RESPONS PUBLIK & KEPUTUSAN KRISIS MEREDA (FLOWCHART) */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <div>
              <h3 className="text-sm font-semibold text-[#172554]">
                Pantau Respons Publik & Keputusan Penyelesaian
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Tahap akhir flowchart sebelum Evaluasi & Laporan SOP
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 bg-slate-50 border border-slate-200 rounded-lg p-3.5 text-xs">
              <div>
                <span className="text-slate-500">Sentimen Negatif Awal</span>
                <p className="text-lg font-bold text-[#DC2626] font-mono-num mt-0.5">
                  {activeCase.negativePct}%
                </p>
              </div>
              <div>
                <span className="text-slate-500">Sentimen Negatif Terkini</span>
                <p className="text-lg font-bold text-[#14B8A6] font-mono-num mt-0.5">
                  {activeCase.afterNegativePct}%
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-800">
                Keputusan Flowchart: Apakah krisis sudah mereda?
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleCrisisNotSubsided}
                  className="px-4 py-2.5 text-xs font-semibold text-[#D97706] bg-[#F59E0B]/10 border border-[#F59E0B]/40 hover:bg-[#F59E0B]/20 rounded-lg inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Tidak — Perbarui Respons
                </button>
                <button
                  type="button"
                  onClick={handleCrisisResolved}
                  className="px-4 py-2.5 text-xs font-semibold text-white bg-[#14B8A6] hover:bg-[#0D9488] rounded-lg inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Ya — Selesai & Evaluasi SOP
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
