import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Camera, Compass, Monitor, Sliders } from 'lucide-react';
import { CameraBodyExplorer } from '../components/interactive/CameraBodyExplorer';
import { CameraHudExplorer } from '../components/interactive/CameraHudExplorer';
import { ExposureSimulator } from '../components/interactive/ExposureSimulator';
import { SceneAssistant } from '../components/interactive/SceneAssistant';
import { SubPageHeader } from '../components/layout/SubPageHeader';

type LabTab = 'body' | 'simulator' | 'hud' | 'assistant';

const LAB_TABS: { id: LabTab; label: string; icon: React.FC<{ className?: string }> }[] = [
  { id: 'body', label: '机身拆解图', icon: Camera },
  { id: 'simulator', label: '参数模拟器', icon: Sliders },
  { id: 'hud', label: '屏幕参数识别', icon: Monitor },
  { id: 'assistant', label: '场景参数助手', icon: Compass },
];

export const LabsPage: React.FC = () => {
  const { labId } = useParams<{ labId?: string }>();
  const navigate = useNavigate();

  const currentTab: LabTab =
    labId === 'simulator' || labId === 'hud' || labId === 'assistant' || labId === 'body'
      ? labId
      : 'body';

  const activeMeta = LAB_TABS.find((t) => t.id === currentTab) ?? LAB_TABS[0];

  return (
    <div>
      <SubPageHeader
        title={activeMeta.label}
        subtitle="互动式相机教学实验室"
        fallbackTo="/"
      />

      <div className="mx-auto max-w-4xl space-y-5 px-4 py-5 sm:px-6">
        {/* Switcher */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {LAB_TABS.map((t) => {
            const Icon = t.icon;
            const active = t.id === currentTab;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => navigate(`/labs/${t.id}`, { replace: true })}
                className={`flex h-11 items-center justify-center gap-2 rounded-xl border text-xs font-semibold transition ${
                  active
                    ? 'border-[#FF5A1F] bg-[#FF5A1F] text-white'
                    : 'border-white/10 bg-[#131519] text-[#A1A7B3] hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Interactive Lab */}
        {currentTab === 'body' && <CameraBodyExplorer />}
        {currentTab === 'simulator' && <ExposureSimulator />}
        {currentTab === 'hud' && <CameraHudExplorer />}
        {currentTab === 'assistant' && <SceneAssistant />}
      </div>
    </div>
  );
};
