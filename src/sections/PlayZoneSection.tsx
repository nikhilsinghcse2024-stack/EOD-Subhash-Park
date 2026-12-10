import React, { useState } from 'react';
import { SITE_CONFIG } from '../data/site';
import { BoatDashGame } from '../games/BoatDashGame';
import { ParkMatchGame } from '../games/ParkMatchGame';
import { Section } from '../components/ui/Section';
import { WaveDivider } from '../components/ParkMark';

export function PlayZoneSection() {
  const [activeGame, setActiveGame] = useState<'boat' | 'match'>('boat');

  return (
    <div className="relative">
      <WaveDivider fill="#12372A" />
      <Section
        id="play"
        surface="forest"
        eyebrow="03 · Play Zone"
        title="Play before you come"
        subtitle="Two light park mini-games built right into this page — paddle across the pond or match park favourites while planning your afternoon."
      >
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="inline-flex items-center gap-1.5 p-1.5 rounded-full bg-white/10 border border-white/15">
            <button
              type="button"
              onClick={() => setActiveGame('boat')}
              className={`min-h-[42px] px-5 rounded-full text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                activeGame === 'boat'
                  ? 'bg-[#F0B43C] text-[#12372A]'
                  : 'text-[#FAF6EC]/85 hover:text-white'
              }`}
            >
              Boat Dash
            </button>
            <button
              type="button"
              onClick={() => setActiveGame('match')}
              className={`min-h-[42px] px-5 rounded-full text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                activeGame === 'match'
                  ? 'bg-[#F0B43C] text-[#12372A]'
                  : 'text-[#FAF6EC]/85 hover:text-white'
              }`}
            >
              Park Match
            </button>
          </div>

          {SITE_CONFIG.gameRewards.enabled && (
            <p className="text-sm text-[#F0B43C] font-medium">
              {SITE_CONFIG.gameRewards.title}: {SITE_CONFIG.gameRewards.description}
            </p>
          )}
        </div>

        {activeGame === 'boat' ? <BoatDashGame /> : <ParkMatchGame />}
      </Section>
      <WaveDivider fill="#FAF6EC" className="-mt-1 bg-[#12372A]" />
    </div>
  );
}
