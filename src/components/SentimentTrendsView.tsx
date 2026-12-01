import React, { useMemo, useState } from 'react';
import { PeriodFilter, SocialPlatform, TREND_SERIES } from '../data/crisisData';

const PLATFORMS: ('Semua' | SocialPlatform)[] = [
  'Semua',
  'X',
  'Instagram',
  'TikTok',
  'Facebook',
];

const PLATFORM_COLORS: Record<SocialPlatform, string> = {
  X: '#172554',
  Instagram: '#7C3AED',
  TikTok: '#14B8A6',
  Facebook: '#F59E0B',
};

export const SentimentTrendsView: React.FC = () => {
  const [period, setPeriod] = useState<PeriodFilter>('24h');
  const [selectedPlatform, setSelectedPlatform] = useState<'Semua' | SocialPlatform>('Semua');
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const series = TREND_SERIES[period];

  const mentionChartData = useMemo(() => {
    return series.map((pt) => {
      const value =
        selectedPlatform === 'Semua'
          ? pt.mentions.X + pt.mentions.Instagram + pt.mentions.TikTok + pt.mentions.Facebook
          : pt.mentions[selectedPlatform];
      return {
        label: pt.label,
        value,
        sentimentPct: pt.sentimentPct,
        mentions: pt.mentions,
      };
    });
  }, [series, selectedPlatform]);

  const maxMention = useMemo(() => {
    return Math.max(10, ...mentionChartData.map((d) => d.value));
  }, [mentionChartData]);

  const platformTotals = useMemo(() => {
    const totals: Record<SocialPlatform, number> = {
      X: 0,
      Instagram: 0,
      TikTok: 0,
      Facebook: 0,
    };
    series.forEach((pt) => {
      totals.X += pt.mentions.X;
      totals.Instagram += pt.mentions.Instagram;
      totals.TikTok += pt.mentions.TikTok;
      totals.Facebook += pt.mentions.Facebook;
    });
    const grandTotal = totals.X + totals.Instagram + totals.TikTok + totals.Facebook;
    return (['X', 'Instagram', 'TikTok', 'Facebook'] as SocialPlatform[]).map((p) => ({
      platform: p,
      total: totals[p],
      share: grandTotal > 0 ? Math.round((totals[p] / grandTotal) * 100) : 0,
    }));
  }, [series]);

  const summaryMetrics = useMemo(() => {
    const totalVolume = mentionChartData.reduce((acc, d) => acc + d.value, 0);
    const peakPoint = mentionChartData.reduce(
      (best, cur) => (cur.value > best.value ? cur : best),
      mentionChartData[0]
    );
    const avgNeg = Math.round(
      mentionChartData.reduce((acc, d) => acc + d.sentimentPct.negatif, 0) /
        mentionChartData.length
    );
    const avgPos = Math.round(
      mentionChartData.reduce((acc, d) => acc + d.sentimentPct.positif, 0) /
        mentionChartData.length
    );
    return { totalVolume, peakPoint, avgNeg, avgPos };
  }, [mentionChartData]);

  // SVG Line chart geometry
  const svgW = 640;
  const svgH = 220;
  const padX = 36;
  const padY = 24;
  const plotW = svgW - padX * 2;
  const plotH = svgH - padY * 2;

  const linePoints = mentionChartData.map((d, idx) => {
    const x =
      mentionChartData.length === 1
        ? padX + plotW / 2
        : padX + (idx / (mentionChartData.length - 1)) * plotW;
    const y = padY + plotH - (d.value / maxMention) * plotH;
    return { x, y, ...d };
  });

  const polylineStr = linePoints.map((p) => `${p.x},${p.y}`).join(' ');
  const areaPathStr =
    linePoints.length > 0
      ? `M ${linePoints[0].x},${padY + plotH} L ${linePoints
          .map((p) => `${p.x},${p.y}`)
          .join(' L ')} L ${linePoints[linePoints.length - 1].x},${padY + plotH} Z`
      : '';

  return (
    <div className="space-y-6">
      {/* Filter Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-600 mr-1">Platform:</span>
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto">
            {PLATFORMS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setSelectedPlatform(p)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedPlatform === p
                    ? 'bg-[#172554] text-white'
                    : 'text-slate-600 hover:text-[#172554]'
                }`}
              >
                {p === 'Semua' ? 'Semua Platform' : p}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-600">Periode:</span>
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {(
              [
                { id: '24h', label: '24 Jam' },
                { id: '7d', label: '7 Hari' },
                { id: '30d', label: '30 Hari' },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setPeriod(item.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  period === item.id
                    ? 'bg-[#7C3AED] text-white'
                    : 'text-slate-600 hover:text-[#172554]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Ringkasan Statistik Filter */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <p className="text-xs font-medium text-slate-500">Total Mention ({selectedPlatform})</p>
          <p className="mt-1 text-2xl font-bold text-[#172554] font-mono-num">
            {summaryMetrics.totalVolume.toLocaleString('id-ID')}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <p className="text-xs font-medium text-slate-500">Puncak Percakapan</p>
          <p className="mt-1 text-2xl font-bold text-[#7C3AED] font-mono-num">
            {summaryMetrics.peakPoint.value.toLocaleString('id-ID')}
          </p>
          <p className="text-xs text-slate-500 mt-0.5">pada {summaryMetrics.peakPoint.label}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <p className="text-xs font-medium text-slate-500">Rata-rata Sentimen Negatif</p>
          <p className="mt-1 text-2xl font-bold text-[#DC2626] font-mono-num">
            {summaryMetrics.avgNeg}%
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <p className="text-xs font-medium text-slate-500">Rata-rata Sentimen Positif</p>
          <p className="mt-1 text-2xl font-bold text-[#14B8A6] font-mono-num">
            {summaryMetrics.avgPos}%
          </p>
        </div>
      </div>

      {/* Grafik 1: Tren Jumlah Mention */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-semibold text-[#172554]">
              Grafik Tren Jumlah Mention ({selectedPlatform === 'Semua' ? 'Seluruh Platform' : selectedPlatform})
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Arahkan kursor pada titik grafik untuk melihat rincian volume percakapan
            </p>
          </div>
          {hoveredIndex !== null && linePoints[hoveredIndex] && (
            <div className="text-xs font-mono-num bg-[#172554] text-white px-3 py-1.5 rounded-md">
              {linePoints[hoveredIndex].label}: {linePoints[hoveredIndex].value.toLocaleString('id-ID')} mention · Negatif{' '}
              {linePoints[hoveredIndex].sentimentPct.negatif}%
            </div>
          )}
        </div>

        <div className="w-full overflow-x-auto">
          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            className="w-full h-56 min-w-[460px]"
            role="img"
            aria-label="Grafik tren jumlah mention"
          >
            <defs>
              <linearGradient id="mentionFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.01" />
              </linearGradient>
            </defs>

            {/* Horizontal grid lines */}
            {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
              const y = padY + plotH - ratio * plotH;
              const labelVal = Math.round(ratio * maxMention);
              return (
                <g key={ratio}>
                  <line
                    x1={padX}
                    y1={y}
                    x2={svgW - padX}
                    y2={y}
                    stroke="#E2E8F0"
                    strokeDasharray="3 3"
                  />
                  <text
                    x={padX - 6}
                    y={y + 3}
                    textAnchor="end"
                    className="fill-slate-400 text-[10px] font-mono-num"
                  >
                    {labelVal}
                  </text>
                </g>
              );
            })}

            {/* Area & Line */}
            <path d={areaPathStr} fill="url(#mentionFill)" />
            <polyline
              fill="none"
              stroke="#172554"
              strokeWidth="2.5"
              strokeLinejoin="round"
              strokeLinecap="round"
              points={polylineStr}
            />

            {/* Data points */}
            {linePoints.map((pt, idx) => (
              <g
                key={pt.label}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="cursor-pointer"
              >
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={hoveredIndex === idx ? 6 : 4}
                  fill={hoveredIndex === idx ? '#7C3AED' : '#172554'}
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />
                <text
                  x={pt.x}
                  y={svgH - 4}
                  textAnchor="middle"
                  className="fill-slate-500 text-[10px]"
                >
                  {pt.label}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>

      {/* Grafik 2 & 3: Perkembangan Sentimen & Perbandingan Platform */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Perkembangan Sentimen */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-[#172554]">
                Perkembangan Sentimen Publik
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Proporsi sentimen Negatif, Netral, dan Positif per waktu
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-xs bg-[#DC2626]" />
                Negatif
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-xs bg-slate-300" />
                Netral
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-xs bg-[#14B8A6]" />
                Positif
              </span>
            </div>
          </div>

          <div className="space-y-3 pt-1">
            {mentionChartData.map((row) => (
              <div key={row.label} className="grid grid-cols-12 items-center gap-3 text-xs">
                <span className="col-span-2 font-medium text-slate-700 font-mono-num">
                  {row.label}
                </span>
                <div className="col-span-7 h-5 rounded-md overflow-hidden flex bg-slate-100">
                  <div
                    style={{ width: `${row.sentimentPct.negatif}%` }}
                    className="bg-[#DC2626] h-full"
                    title={`Negatif ${row.sentimentPct.negatif}%`}
                  />
                  <div
                    style={{ width: `${row.sentimentPct.netral}%` }}
                    className="bg-slate-300 h-full"
                    title={`Netral ${row.sentimentPct.netral}%`}
                  />
                  <div
                    style={{ width: `${row.sentimentPct.positif}%` }}
                    className="bg-[#14B8A6] h-full"
                    title={`Positif ${row.sentimentPct.positif}%`}
                  />
                </div>
                <span className="col-span-3 text-right font-mono-num text-slate-600">
                  <span className="text-[#DC2626] font-semibold">{row.sentimentPct.negatif}%</span> /{' '}
                  <span className="text-[#0F766E] font-semibold">{row.sentimentPct.positif}%</span>
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Perbandingan Percakapan Berdasarkan Platform */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 space-y-4">
          <div>
            <h3 className="text-sm font-semibold text-[#172554]">
              Perbandingan Percakapan per Platform
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Distribusi mention pada periode terpilih
            </p>
          </div>

          <div className="space-y-4 pt-1">
            {platformTotals.map((item) => {
              const isHighlighted =
                selectedPlatform === 'Semua' || selectedPlatform === item.platform;
              return (
                <button
                  key={item.platform}
                  type="button"
                  onClick={() =>
                    setSelectedPlatform(
                      selectedPlatform === item.platform ? 'Semua' : item.platform
                    )
                  }
                  className={`w-full text-left space-y-1.5 transition-opacity cursor-pointer ${
                    isHighlighted ? 'opacity-100' : 'opacity-45'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#172554]">{item.platform}</span>
                    <span className="font-mono-num text-slate-600">
                      {item.total.toLocaleString('id-ID')} ({item.share}%)
                    </span>
                  </div>
                  <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${item.share}%`,
                        backgroundColor: PLATFORM_COLORS[item.platform],
                      }}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          <p className="text-[11px] text-slate-500 pt-1">
            Klik salah satu batang platform untuk memfokuskan grafik tren mention.
          </p>
        </div>
      </div>
    </div>
  );
};
