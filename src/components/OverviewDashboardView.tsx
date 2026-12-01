import React, { useMemo } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  MessageSquareText,
  ShieldAlert,
} from 'lucide-react';
import {
  CrisisCase,
  LEVEL_LABELS,
  SocialPlatform,
  STAGE_LABELS,
} from '../data/crisisData';
import { CrisisTimeline } from './CrisisTimeline';

interface OverviewDashboardViewProps {
  cases: CrisisCase[];
  onNavigateToTrends: () => void;
  onNavigateToMentions: () => void;
  onOpenCaseHandling: (caseId: string) => void;
}

const PLATFORMS: SocialPlatform[] = ['X', 'Instagram', 'TikTok', 'Facebook'];

export const OverviewDashboardView: React.FC<OverviewDashboardViewProps> = ({
  cases,
  onNavigateToTrends,
  onNavigateToMentions,
  onOpenCaseHandling,
}) => {
  const stats = useMemo(() => {
    const totalMentions = cases.reduce((acc, item) => acc + item.mentionVolume, 0);
    const avgNegativePct =
      cases.length > 0
        ? Math.round(cases.reduce((acc, item) => acc + item.negativePct, 0) / cases.length)
        : 0;

    const activeHigh = cases.filter(
      (c) => c.level === 'tinggi' && c.stage !== 'evaluasi_sop'
    );
    const activeMedium = cases.filter(
      (c) => c.level === 'sedang' && c.stage !== 'evaluasi_sop'
    );

    const overallLevel: 'tinggi' | 'sedang' | 'rendah' =
      activeHigh.length > 0 ? 'tinggi' : activeMedium.length > 0 ? 'sedang' : 'rendah';

    const priorityCase =
      activeHigh[0] ?? activeMedium[0] ?? cases.find((c) => c.stage !== 'evaluasi_sop') ?? cases[0];

    return {
      totalMentions,
      avgNegativePct,
      overallLevel,
      activeHighCount: activeHigh.length,
      activeMediumCount: activeMedium.length,
      priorityCase,
    };
  }, [cases]);

  const platformBreakdown = useMemo(() => {
    const map: Record<SocialPlatform, number> = {
      X: 0,
      Instagram: 0,
      TikTok: 0,
      Facebook: 0,
    };
    cases.forEach((c) => {
      map[c.platform] += c.mentionVolume;
    });
    const maxVal = Math.max(1, ...Object.values(map));
    return PLATFORMS.map((p) => ({
      platform: p,
      volume: map[p],
      pct: Math.round((map[p] / maxVal) * 100),
    }));
  }, [cases]);

  const levelMeta =
    stats.overallLevel === 'tinggi'
      ? {
          label: 'Tinggi',
          colorText: 'text-[#DC2626]',
          colorBg: 'bg-[#DC2626]/10',
          colorBorder: 'border-[#DC2626]/30',
          desc: `${stats.activeHighCount} isu kritis memerlukan aktivasi Tim Krisis`,
        }
      : stats.overallLevel === 'sedang'
        ? {
            label: 'Sedang',
            colorText: 'text-[#D97706]',
            colorBg: 'bg-[#F59E0B]/15',
            colorBorder: 'border-[#F59E0B]/40',
            desc: `${stats.activeMediumCount} isu memerlukan respons cepat admin`,
          }
        : {
            label: 'Rendah',
            colorText: 'text-[#0F766E]',
            colorBg: 'bg-[#14B8A6]/15',
            colorBorder: 'border-[#14B8A6]/40',
            desc: 'Situasi komunikasi publik terkendali',
          };

  return (
    <div className="space-y-6">
      {/* Banner Peringatan Krisis */}
      {stats.priorityCase && (stats.overallLevel === 'tinggi' || stats.overallLevel === 'sedang') ? (
        <div
          className={`rounded-xl border p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white ${
            stats.overallLevel === 'tinggi' ? 'border-[#DC2626]/40' : 'border-[#F59E0B]/50'
          }`}
        >
          <div className="flex items-start gap-3.5">
            <div
              className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                stats.overallLevel === 'tinggi'
                  ? 'bg-[#DC2626] text-white'
                  : 'bg-[#F59E0B] text-white'
              }`}
            >
              {stats.overallLevel === 'tinggi' ? (
                <AlertOctagon className="w-5 h-5" />
              ) : (
                <AlertTriangle className="w-5 h-5" />
              )}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span
                  className={`font-semibold ${
                    stats.overallLevel === 'tinggi' ? 'text-[#DC2626]' : 'text-[#D97706]'
                  }`}
                >
                  Peringatan Potensi Krisis ({LEVEL_LABELS[stats.priorityCase.level]})
                </span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span className="font-mono-num text-slate-500">{stats.priorityCase.id}</span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span className="text-slate-500">{stats.priorityCase.platform}</span>
              </div>
              <h2 className="mt-1 text-base font-semibold text-[#172554]">
                {stats.priorityCase.title}
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Terdeteksi {stats.priorityCase.mentionVolume} mention dengan sentimen negatif{' '}
                <span className="font-mono-num font-semibold text-slate-900">
                  {stats.priorityCase.negativePct}%
                </span>{' '}
                dan jangkauan{' '}
                <span className="font-mono-num font-semibold text-slate-900">
                  {stats.priorityCase.reach.toLocaleString('id-ID')}
                </span>
                . Status saat ini: {stats.priorityCase.handlingStatus}.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenCaseHandling(stats.priorityCase.id)}
            className="px-4 py-2.5 text-xs font-semibold text-white bg-[#172554] hover:bg-[#1e3a8a] rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Tangani Krisis Aktif
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="rounded-xl border border-[#14B8A6]/40 bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#14B8A6] text-white flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#0F766E]">Status Pemantauan Normal</p>
              <h2 className="mt-0.5 text-base font-semibold text-[#172554]">
                Tidak ada lonjakan krisis aktif pada periode pemantauan ini
              </h2>
              <p className="mt-0.5 text-sm text-slate-600">
                Sistem tetap memantau mention, komentar, dan tren di X, Instagram, TikTok, dan Facebook.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onNavigateToMentions}
            className="px-4 py-2 text-xs font-semibold text-[#172554] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Lihat Mention Terbaru
          </button>
        </div>
      )}

      {/* 3 Kartu Statistik Utama */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Jumlah Mention</span>
            <MessageSquareText className="w-4 h-4 text-[#7C3AED]" />
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-[#172554] font-mono-num">
              {stats.totalMentions.toLocaleString('id-ID')}
            </span>
            <span className="text-xs text-slate-500">percakapan terpantau</span>
          </div>
          <p className="mt-2 text-xs text-slate-500">
            Akumulasi dari {cases.length} isu lintas X, Instagram, TikTok, dan Facebook.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">
              Persentase Sentimen Negatif
            </span>
            <BarChart3 className="w-4 h-4 text-[#F59E0B]" />
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span
              className={`text-3xl font-bold font-mono-num ${
                stats.avgNegativePct >= 50
                  ? 'text-[#DC2626]'
                  : stats.avgNegativePct >= 30
                    ? 'text-[#D97706]'
                    : 'text-[#14B8A6]'
              }`}
            >
              {stats.avgNegativePct}%
            </span>
            <span className="text-xs text-slate-500">rata-rata sentimen negatif</span>
          </div>
          <div className="mt-3 w-full h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${
                stats.avgNegativePct >= 50
                  ? 'bg-[#DC2626]'
                  : stats.avgNegativePct >= 30
                    ? 'bg-[#F59E0B]'
                    : 'bg-[#14B8A6]'
              }`}
              style={{ width: `${Math.min(100, stats.avgNegativePct)}%` }}
            />
          </div>
        </div>

        <div className={`bg-white border rounded-xl p-5 flex flex-col justify-between ${levelMeta.colorBorder}`}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Level Krisis Saat Ini</span>
            <ShieldAlert className={`w-4 h-4 ${levelMeta.colorText}`} />
          </div>
          <div className="mt-3 flex items-center gap-3">
            <span className={`text-3xl font-bold ${levelMeta.colorText}`}>
              {levelMeta.label}
            </span>
            <span
              className={`px-2.5 py-0.5 text-xs font-semibold rounded-md ${levelMeta.colorBg} ${levelMeta.colorText}`}
            >
              Prioritas {levelMeta.label}
            </span>
          </div>
          <p className="mt-2 text-xs text-slate-600">{levelMeta.desc}</p>
        </div>
      </div>

      {/* Timeline Progres Penanganan Isu Utama */}
      {stats.priorityCase && (
        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-[#172554]">
                Timeline Penanganan Krisis Prioritas ({stats.priorityCase.id})
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {stats.priorityCase.title} — mengikuti urutan alur kerja flowchart kelompok
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenCaseHandling(stats.priorityCase.id)}
              className="text-xs font-semibold text-[#7C3AED] hover:text-[#6D28D9] inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
            >
              Kelola Tahapan
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <CrisisTimeline stage={stats.priorityCase.stage} compact />
        </div>
      )}

      {/* Split Grid: Distribusi Platform & Daftar Isu Terkini */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Perbandingan Percakapan per Platform */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-[#172554]">
                Percakapan per Platform
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                X, Instagram, TikTok, dan Facebook
              </p>
            </div>
            <button
              type="button"
              onClick={onNavigateToTrends}
              className="text-xs font-semibold text-[#7C3AED] hover:text-[#6D28D9] cursor-pointer whitespace-nowrap"
            >
              Grafik Detail →
            </button>
          </div>

          <div className="space-y-3.5 pt-1">
            {platformBreakdown.map((item) => (
              <div key={item.platform} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-800">{item.platform}</span>
                  <span className="font-mono-num text-slate-600">
                    {item.volume.toLocaleString('id-ID')} mention
                  </span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${item.pct}%`,
                      backgroundColor:
                        item.platform === 'X'
                          ? '#172554'
                          : item.platform === 'TikTok'
                            ? '#7C3AED'
                            : item.platform === 'Facebook'
                              ? '#14B8A6'
                              : '#64748B',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Ringkasan Isu & Status Penanganan */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-[#172554]">
                Antrean Isu & Status Penanganan
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Pilih isu untuk menjalankan klasifikasi, eskalasi, atau rilis pernyataan
              </p>
            </div>
            <button
              type="button"
              onClick={onNavigateToMentions}
              className="text-xs font-semibold text-[#7C3AED] hover:text-[#6D28D9] cursor-pointer whitespace-nowrap"
            >
              Semua Mention →
            </button>
          </div>

          <div className="divide-y divide-slate-200">
            {cases.slice(0, 4).map((item) => {
              const levelTextClass =
                item.level === 'tinggi'
                  ? 'text-[#DC2626] font-semibold'
                  : item.level === 'sedang'
                    ? 'text-[#D97706] font-semibold'
                    : item.level === 'rendah'
                      ? 'text-[#0F766E] font-medium'
                      : 'text-slate-500';
              return (
                <div
                  key={item.id}
                  className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/80 transition-colors"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono-num font-semibold text-[#172554]">
                        {item.id}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.platform}</span>
                      <span aria-hidden="true">·</span>
                      <span className={levelTextClass}>
                        Level {LEVEL_LABELS[item.level]}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-slate-900 truncate">
                      {item.title}
                    </p>
                    <p className="text-xs text-slate-500">
                      Tahap: <span className="text-slate-700 font-medium">{STAGE_LABELS[item.stage]}</span> · PJ: {item.pic}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenCaseHandling(item.id)}
                    className="px-3 py-1.5 text-xs font-medium text-[#172554] bg-slate-100 hover:bg-[#172554] hover:text-white rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Buka Penanganan
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Transparansi Data Simulasi */}
      <p className="text-xs text-slate-500">
        Catatan demonstrasi: Data mention, sentimen, dan metrik platform pada dashboard ini menggunakan dataset simulasi untuk keperluan praktik perkuliahan (belum terhubung ke API media sosial secara langsung).
      </p>
    </div>
  );
};
