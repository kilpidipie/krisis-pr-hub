import React, { useState } from 'react';
import {
  Activity,
  FileBarChart2,
  GitBranch,
  Layers,
  LayoutDashboard,
  MessageSquareText,
  PenTool,
  Plus,
  ShieldAlert,
} from 'lucide-react';
import {
  CrisisCase,
  INITIAL_CRISIS_CASES,
  SocialPlatform,
} from './data/crisisData';
import { OverviewDashboardView } from './components/OverviewDashboardView';
import { SentimentTrendsView } from './components/SentimentTrendsView';
import { LatestMentionsView } from './components/LatestMentionsView';
import { CrisisHandlingView } from './components/CrisisHandlingView';
import { ReportsEvaluationView } from './components/ReportsEvaluationView';
import { FlowchartMappingView } from './components/FlowchartMappingView';
import { WireframeSketchView } from './components/WireframeSketchView';
import { IterativeModelView } from './components/IterativeModelView';

type ActiveMenu =
  | 'ringkasan'
  | 'tren'
  | 'mention'
  | 'penanganan'
  | 'laporan'
  | 'flowchart'
  | 'wireframe'
  | 'iteratif';

const PRIMARY_MENUS: {
  id: ActiveMenu;
  label: string;
  pageTitle: string;
  icon: React.FC<{ className?: string }>;
}[] = [
  {
    id: 'ringkasan',
    label: 'Ringkasan',
    pageTitle: 'Ringkasan Monitoring Krisis',
    icon: LayoutDashboard,
  },
  {
    id: 'tren',
    label: 'Tren Sentimen',
    pageTitle: 'Tren Sentimen & Perbandingan Platform',
    icon: Activity,
  },
  {
    id: 'mention',
    label: 'Mention Terbaru',
    pageTitle: 'Mention Terbaru Lintas Media Sosial',
    icon: MessageSquareText,
  },
  {
    id: 'penanganan',
    label: 'Penanganan Krisis',
    pageTitle: 'Klasifikasi, Eskalasi & Pernyataan Resmi',
    icon: ShieldAlert,
  },
  {
    id: 'laporan',
    label: 'Laporan',
    pageTitle: 'Evaluasi & Laporan Penyelesaian Krisis',
    icon: FileBarChart2,
  },
];

const REFERENCE_MENUS: {
  id: ActiveMenu;
  label: string;
  pageTitle: string;
  icon: React.FC<{ className?: string }>;
}[] = [
  {
    id: 'flowchart',
    label: 'Acuan Flowchart',
    pageTitle: 'Korelasi Flowchart Kelompok & Fitur Sistem',
    icon: GitBranch,
  },
  {
    id: 'wireframe',
    label: 'Sketsa Wireframe',
    pageTitle: 'Sketsa Low-Fidelity Aplikasi',
    icon: PenTool,
  },
  {
    id: 'iteratif',
    label: 'Siklus Iteratif',
    pageTitle: 'Tahapan Pengembangan Iteratif',
    icon: Layers,
  },
];

export default function App() {
  const [activeMenu, setActiveMenu] = useState<ActiveMenu>('ringkasan');
  const [cases, setCases] = useState<CrisisCase[]>(INITIAL_CRISIS_CASES);
  const [selectedCaseId, setSelectedCaseId] = useState<string>(
    INITIAL_CRISIS_CASES[0].id
  );

  // Add Mention Modal state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newPlatform, setNewPlatform] = useState<SocialPlatform>('X');
  const [newAuthor, setNewAuthor] = useState('');
  const [newExcerpt, setNewExcerpt] = useState('');
  const [newNegativePct, setNewNegativePct] = useState(55);
  const [newReach, setNewReach] = useState(12500);

  const handleUpdateCase = (updated: CrisisCase) => {
    setCases((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
  };

  const handleOpenCaseHandling = (caseId: string) => {
    setSelectedCaseId(caseId);
    setActiveMenu('penanganan');
  };

  const handleOpenReportForCase = (caseId: string) => {
    setSelectedCaseId(caseId);
    setActiveMenu('laporan');
  };

  const handleQuickMarkSafe = (caseId: string) => {
    setCases((prev) =>
      prev.map((c) =>
        c.id === caseId
          ? {
              ...c,
              indikasiKrisis: false,
              level: 'rendah',
              stage: 'lanjut_monitoring',
              handlingStatus: 'Lanjut Monitoring (Non-Krisis)',
            }
          : c
      )
    );
  };

  const handleCreateMention = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newExcerpt.trim()) return;

    const nextNum = String(cases.length + 1).padStart(2, '0');
    const negPct = Math.max(0, Math.min(100, Number(newNegativePct) || 0));
    const newCase: CrisisCase = {
      id: `KR-2026-${nextNum}`,
      title: newTitle.trim() || `Isu Baru di ${newPlatform}`,
      platform: newPlatform,
      author: newAuthor.trim() || '@warganet_pantau',
      excerpt: newExcerpt.trim(),
      timestamp: 'Baru saja',
      reach: Number(newReach) || 5000,
      sentimentScore: Math.round(50 - negPct * 1.3),
      negativePct: negPct,
      afterNegativePct: negPct,
      mentionVolume: Math.max(12, Math.round((Number(newReach) || 5000) / 240)),
      stage: 'mention_sentimen',
      level: negPct >= 65 ? 'tinggi' : negPct >= 35 ? 'sedang' : 'belum_ditentukan',
      indikasiKrisis: negPct >= 35 ? true : null,
      krisisMereda: null,
      classificationReasons: [
        `Sentimen negatif awal tercatat sebesar ${negPct}% pada ${newPlatform}.`,
        `Estimasi jangkauan awal mencapai ${(Number(newReach) || 5000).toLocaleString('id-ID')} audiens.`,
      ],
      crisisTeamActive: false,
      handlingStatus: 'Baru Masuk — Perlu Triage & Klasifikasi',
      pic: 'Admin Monitoring Humas',
      escalationHistory: [
        {
          id: `LOG-${Date.now().toString().slice(-4)}`,
          time: 'Baru saja',
          actor: 'Sistem Monitoring (Simulasi)',
          action: 'Mention Baru Masuk',
          note: `Menambahkan isu dari ${newPlatform} ke antrean pemantauan.`,
        },
      ],
      statement: {
        title: `Tanggapan Resmi Terkait ${newTitle.trim() || 'Isu Terkini'}`,
        fakta: '',
        empati: '',
        tindakan: '',
        approvalStatus: 'Draft',
        publishStatus: 'Belum Dipublikasikan',
      },
      sopLesson: '',
    };

    setCases((prev) => [newCase, ...prev]);
    setSelectedCaseId(newCase.id);
    setNewTitle('');
    setNewAuthor('');
    setNewExcerpt('');
    setIsAddModalOpen(false);
    setActiveMenu('mention');
  };

  const activeItem =
    [...PRIMARY_MENUS, ...REFERENCE_MENUS].find((m) => m.id === activeMenu) ??
    PRIMARY_MENUS[0];

  return (
    <div className="min-h-screen bg-[#F1F5F9] text-slate-900 flex flex-col lg:flex-row">
      {/* Sidebar Navigasi — Dark Navy (#172554) */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 bg-[#172554] text-white">
        {/* Brand Logo & Name */}
        <div className="h-16 px-5 flex items-center gap-3 border-b border-white/10">
          <svg
            viewBox="0 0 36 36"
            className="w-8 h-8 shrink-0"
            aria-hidden="true"
          >
            <rect width="36" height="36" rx="8" fill="#7C3AED" />
            <path
              d="M18 6L28 10.5V17.5C28 23.6 23.7 28.9 18 30.5C12.3 28.9 8 23.6 8 17.5V10.5L18 6Z"
              fill="#172554"
              stroke="#14B8A6"
              strokeWidth="1.8"
            />
            <path
              d="M12.5 18.5H15.5L17.2 14.5L19.4 22L21.2 18.5H23.5"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div className="min-w-0">
            <span className="font-display text-sm font-bold tracking-tight text-white block whitespace-nowrap">
              Krisis PR Hub
            </span>
            <span className="text-[11px] text-slate-300 block truncate">
              Manajemen Krisis Humas
            </span>
          </div>
        </div>

        {/* 5 Menu Utama */}
        <nav className="flex-1 p-3 space-y-1">
          <p className="px-3 pt-1 pb-2 text-[11px] font-semibold text-slate-400">
            Menu Utama
          </p>
          {PRIMARY_MENUS.map((item) => {
            const Icon = item.icon;
            const isActive = activeMenu === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveMenu(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-[#7C3AED] text-white font-semibold'
                    : 'text-slate-200 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}

          <div className="pt-4 mt-4 border-t border-white/10 space-y-1">
            <p className="px-3 pb-1 text-[11px] font-semibold text-slate-400">
              Referensi Sistem
            </p>
            {REFERENCE_MENUS.map((item) => {
              const Icon = item.icon;
              const isActive = activeMenu === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveMenu(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 text-xs rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[#14B8A6] text-[#172554] font-semibold'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>

        <div className="p-4 border-t border-white/10 text-[11px] text-slate-300 space-y-0.5">
          <p className="font-semibold text-white">Acuan Alur Kerja</p>
          <p className="text-slate-400">Flowchart Pengelolaan Krisis</p>
        </div>
      </aside>

      {/* Main Content Shell */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="lg:hidden flex items-center gap-2 shrink-0">
              <div className="w-7 h-7 rounded-md bg-[#172554] flex items-center justify-center text-white text-xs font-bold">
                KP
              </div>
              <span className="font-display text-sm font-bold text-[#172554] whitespace-nowrap">
                Krisis PR Hub
              </span>
            </div>
            <span className="lg:hidden text-slate-300" aria-hidden="true">
              /
            </span>
            <h1 className="text-sm sm:text-base font-semibold text-[#172554] truncate">
              {activeItem.pageTitle}
            </h1>
          </div>

          <button
            type="button"
            onClick={() => setIsAddModalOpen(true)}
            className="px-3.5 py-2 text-xs font-semibold text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-lg transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Simulasikan Mention
          </button>
        </header>

        {/* Mobile Navigation Strip */}
        <div className="lg:hidden bg-[#172554] px-4 py-2 flex items-center gap-1.5 overflow-x-auto">
          {[...PRIMARY_MENUS, ...REFERENCE_MENUS].map((item) => {
            const isActive = activeMenu === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveMenu(item.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#7C3AED] text-white'
                    : 'text-slate-200 hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Viewport Content */}
        <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto">
          {activeMenu === 'ringkasan' && (
            <OverviewDashboardView
              cases={cases}
              onNavigateToTrends={() => setActiveMenu('tren')}
              onNavigateToMentions={() => setActiveMenu('mention')}
              onOpenCaseHandling={handleOpenCaseHandling}
            />
          )}

          {activeMenu === 'tren' && <SentimentTrendsView />}

          {activeMenu === 'mention' && (
            <LatestMentionsView
              cases={cases}
              onOpenCaseHandling={handleOpenCaseHandling}
              onQuickMarkSafe={handleQuickMarkSafe}
              onOpenAddModal={() => setIsAddModalOpen(true)}
            />
          )}

          {activeMenu === 'penanganan' && (
            <CrisisHandlingView
              cases={cases}
              selectedCaseId={selectedCaseId}
              onSelectCaseId={setSelectedCaseId}
              onUpdateCase={handleUpdateCase}
              onOpenReportForCase={handleOpenReportForCase}
            />
          )}

          {activeMenu === 'laporan' && (
            <ReportsEvaluationView
              cases={cases}
              selectedCaseId={selectedCaseId}
              onSelectCaseId={setSelectedCaseId}
              onUpdateCase={handleUpdateCase}
            />
          )}

          {activeMenu === 'flowchart' && <FlowchartMappingView />}

          {activeMenu === 'wireframe' && <WireframeSketchView />}

          {activeMenu === 'iteratif' && <IterativeModelView />}
        </main>
      </div>

      {/* Modal Tambah Mention Simulasi */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#172554]/50 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-xl w-full max-w-lg p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-base font-semibold text-[#172554]">
                Simulasikan Mention Media Sosial Baru
              </h3>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="text-xs font-medium text-slate-500 hover:text-slate-900 cursor-pointer"
              >
                Tutup
              </button>
            </div>

            <form onSubmit={handleCreateMention} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Judul Singkat Isu
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Contoh: Keluhan antrean layanan cabang di media sosial"
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Platform
                  </label>
                  <select
                    value={newPlatform}
                    onChange={(e) =>
                      setNewPlatform(e.target.value as SocialPlatform)
                    }
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900"
                  >
                    <option value="X">X</option>
                    <option value="Instagram">Instagram</option>
                    <option value="TikTok">TikTok</option>
                    <option value="Facebook">Facebook</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Akun Sumber
                  </label>
                  <input
                    type="text"
                    value={newAuthor}
                    onChange={(e) => setNewAuthor(e.target.value)}
                    placeholder="@nama_akun"
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Isi Mention / Komentar / Tren
                </label>
                <textarea
                  rows={3}
                  required
                  value={newExcerpt}
                  onChange={(e) => setNewExcerpt(e.target.value)}
                  placeholder="Tuliskan isi mention atau komentar publik..."
                  className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Persentase Sentimen Negatif (%)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={newNegativePct}
                    onChange={(e) => setNewNegativePct(Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 font-mono-num"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Estimasi Jangkauan
                  </label>
                  <input
                    type="number"
                    min={100}
                    value={newReach}
                    onChange={(e) => setNewReach(Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 font-mono-num"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#172554] hover:bg-[#1e3a8a] rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Tambahkan ke Monitoring
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
