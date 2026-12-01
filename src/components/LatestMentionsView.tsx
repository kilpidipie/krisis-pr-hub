import React, { useMemo, useState } from 'react';
import { ArrowRight, Plus, Search } from 'lucide-react';
import {
  CrisisCase,
  CrisisLevel,
  LEVEL_LABELS,
  SocialPlatform,
  STAGE_LABELS,
} from '../data/crisisData';

interface LatestMentionsViewProps {
  cases: CrisisCase[];
  onOpenCaseHandling: (caseId: string) => void;
  onQuickMarkSafe: (caseId: string) => void;
  onOpenAddModal: () => void;
}

export const LatestMentionsView: React.FC<LatestMentionsViewProps> = ({
  cases,
  onOpenCaseHandling,
  onQuickMarkSafe,
  onOpenAddModal,
}) => {
  const [platformFilter, setPlatformFilter] = useState<'Semua' | SocialPlatform>('Semua');
  const [levelFilter, setLevelFilter] = useState<'semua' | CrisisLevel>('semua');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = useMemo(() => {
    return cases.filter((item) => {
      const matchPlatform =
        platformFilter === 'Semua' || item.platform === platformFilter;
      const matchLevel = levelFilter === 'semua' || item.level === levelFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchQuery =
        q === '' ||
        item.id.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.excerpt.toLowerCase().includes(q) ||
        item.author.toLowerCase().includes(q);
      return matchPlatform && matchLevel && matchQuery;
    });
  }, [cases, platformFilter, levelFilter, searchQuery]);

  return (
    <div className="space-y-5">
      {/* Filter & Search Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto">
              {(['Semua', 'X', 'Instagram', 'TikTok', 'Facebook'] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPlatformFilter(p)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    platformFilter === p
                      ? 'bg-[#172554] text-white'
                      : 'text-slate-600 hover:text-[#172554]'
                  }`}
                >
                  {p === 'Semua' ? 'Semua Platform' : p}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto">
              {(
                [
                  { id: 'semua', label: 'Semua Level' },
                  { id: 'tinggi', label: 'Tinggi' },
                  { id: 'sedang', label: 'Sedang' },
                  { id: 'rendah', label: 'Rendah' },
                  { id: 'belum_ditentukan', label: 'Baru' },
                ] as const
              ).map((lvl) => (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => setLevelFilter(lvl.id)}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    levelFilter === lvl.id
                      ? 'bg-[#7C3AED] text-white'
                      : 'text-slate-600 hover:text-[#172554]'
                  }`}
                >
                  {lvl.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari kata kunci, akun, ID..."
                className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#7C3AED]"
              />
            </div>
            <button
              type="button"
              onClick={onOpenAddModal}
              className="px-3 py-2 text-xs font-semibold text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-lg inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Tambah Mention
            </button>
          </div>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-[#172554]">
            Daftar Mention & Sentimen Media Sosial
          </h2>
          <span className="text-xs text-slate-500 font-mono-num">
            Menampilkan {filtered.length} dari {cases.length} data
          </span>
        </div>

        {filtered.length === 0 ? (
          <div className="p-10 text-center space-y-2">
            <p className="text-sm font-semibold text-slate-800">
              Tidak ada mention yang sesuai filter
            </p>
            <p className="text-xs text-slate-500">
              Coba ubah filter platform/level atau tambahkan mention simulasi baru.
            </p>
            <button
              type="button"
              onClick={() => {
                setPlatformFilter('Semua');
                setLevelFilter('semua');
                setSearchQuery('');
              }}
              className="mt-2 px-3.5 py-1.5 text-xs font-medium text-[#172554] bg-slate-100 hover:bg-slate-200 rounded-md cursor-pointer"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70 text-[11px] font-semibold text-slate-500">
                  <th className="py-3 px-4 whitespace-nowrap">ID & Platform</th>
                  <th className="py-3 px-4">Konten & Akun</th>
                  <th className="py-3 px-4 text-right whitespace-nowrap">Volume</th>
                  <th className="py-3 px-4 text-right whitespace-nowrap">Sentimen Negatif</th>
                  <th className="py-3 px-4 whitespace-nowrap">Level Krisis</th>
                  <th className="py-3 px-4 whitespace-nowrap">Tahap Flowchart</th>
                  <th className="py-3 px-4 text-right whitespace-nowrap">Tindakan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs">
                {filtered.map((item) => {
                  const levelColor =
                    item.level === 'tinggi'
                      ? 'text-[#DC2626] font-semibold'
                      : item.level === 'sedang'
                        ? 'text-[#D97706] font-semibold'
                        : item.level === 'rendah'
                          ? 'text-[#0F766E] font-medium'
                          : 'text-slate-500';
                  return (
                    <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3.5 px-4 align-top whitespace-nowrap">
                        <div className="font-mono-num font-semibold text-[#172554]">
                          {item.id}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          {item.platform} · {item.timestamp}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 align-top max-w-md">
                        <p className="font-semibold text-slate-900">{item.title}</p>
                        <p className="text-slate-600 mt-0.5 line-clamp-2">{item.excerpt}</p>
                        <p className="text-[11px] text-slate-400 mt-1">
                          Sumber: {item.author} · Jangkauan {item.reach.toLocaleString('id-ID')}
                        </p>
                      </td>
                      <td className="py-3.5 px-4 align-top text-right font-mono-num font-semibold text-slate-800 whitespace-nowrap">
                        {item.mentionVolume}
                      </td>
                      <td className="py-3.5 px-4 align-top text-right font-mono-num whitespace-nowrap">
                        <span
                          className={
                            item.negativePct >= 50
                              ? 'text-[#DC2626] font-semibold'
                              : item.negativePct >= 30
                                ? 'text-[#D97706] font-semibold'
                                : 'text-[#0F766E] font-medium'
                          }
                        >
                          {item.negativePct}%
                        </span>
                      </td>
                      <td className={`py-3.5 px-4 align-top whitespace-nowrap ${levelColor}`}>
                        {LEVEL_LABELS[item.level]}
                      </td>
                      <td className="py-3.5 px-4 align-top whitespace-nowrap text-slate-700">
                        {STAGE_LABELS[item.stage]}
                      </td>
                      <td className="py-3.5 px-4 align-top text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          {item.stage === 'mention_sentimen' && (
                            <button
                              type="button"
                              onClick={() => onQuickMarkSafe(item.id)}
                              className="px-2.5 py-1.5 text-[11px] font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md cursor-pointer"
                            >
                              Non-Krisis
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => onOpenCaseHandling(item.id)}
                            className="px-3 py-1.5 text-[11px] font-semibold text-white bg-[#172554] hover:bg-[#1e3a8a] rounded-md inline-flex items-center gap-1 cursor-pointer"
                          >
                            Tangani
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
