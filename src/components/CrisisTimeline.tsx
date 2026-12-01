import React from 'react';
import { Check } from 'lucide-react';
import { FlowchartStage, getTimelineStepIndex } from '../data/crisisData';

interface CrisisTimelineProps {
  stage: FlowchartStage;
  compact?: boolean;
}

const STEPS = [
  { step: 1, title: 'Monitoring', desc: 'Mention & sentimen' },
  { step: 2, title: 'Klasifikasi Level', desc: 'Rendah / Sedang / Tinggi' },
  { step: 3, title: 'Eskalasi', desc: 'Tim krisis / Balas admin' },
  { step: 4, title: 'Rilis Pernyataan', desc: 'Fakta, empati, tindakan' },
  { step: 5, title: 'Evaluasi', desc: 'Laporan & pembaruan SOP' },
];

export const CrisisTimeline: React.FC<CrisisTimelineProps> = ({ stage, compact = false }) => {
  const currentStep = getTimelineStepIndex(stage);
  const isCompletedAll = stage === 'evaluasi_sop';

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
        {STEPS.map((item) => {
          const isDone = isCompletedAll ? item.step <= 5 : item.step < currentStep;
          const isActive = !isCompletedAll && item.step === currentStep;

          return (
            <div
              key={item.step}
              className={`relative p-3 rounded-lg border transition-colors ${
                isActive
                  ? 'bg-[#172554]/5 border-[#7C3AED]'
                  : isDone
                    ? 'bg-[#14B8A6]/5 border-[#14B8A6]/40'
                    : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-mono-num font-semibold shrink-0 ${
                      isDone
                        ? 'bg-[#14B8A6] text-white'
                        : isActive
                          ? 'bg-[#7C3AED] text-white'
                          : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {isDone ? <Check className="w-3.5 h-3.5 stroke-[2.5]" /> : item.step}
                  </span>
                  <span
                    className={`text-xs font-semibold ${
                      isActive || isDone ? 'text-[#172554]' : 'text-slate-500'
                    }`}
                  >
                    {item.title}
                  </span>
                </div>
              </div>

              {!compact && (
                <p className="mt-1.5 text-[11px] text-slate-500 pl-8">{item.desc}</p>
              )}

              <div className="mt-2 pl-8">
                <span
                  className={`text-[11px] font-medium ${
                    isDone
                      ? 'text-[#0F766E]'
                      : isActive
                        ? 'text-[#7C3AED]'
                        : 'text-slate-400'
                  }`}
                >
                  {isDone ? 'Selesai' : isActive ? 'Sedang Berlangsung' : 'Menunggu'}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
