/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { GameStatus } from '../types';
import { Flame, Timer, Milestone } from 'lucide-react';

interface HUDProps {
  score: number;
  highScore: number;
  survivalTime: number;
  moves: number;
  status: GameStatus;
  onRestart: () => void;
}

export function HUD({ score, highScore, survivalTime, moves, status, onRestart }: HUDProps) {
  return (
    <div className="w-full flex flex-col gap-8 select-none relative z-10">
      {/* Top Header Section as seen in design */}
      <header className="flex justify-between items-end mb-4">
        <div className="space-y-1">
          <div className="text-[10px] tracking-[0.4em] text-orange-500 font-bold uppercase mb-1">
            {status === GameStatus.PLAYING ? 'Level 04 — Obsidian Core' : 'System Standby'}
          </div>
          <h1 className="text-6xl font-black italic tracking-tighter text-white">
            HEAT <span className="text-transparent" style={{ WebkitTextStroke: '1px white' }}>TILES</span>
          </h1>
        </div>
        <div className="text-right flex flex-col items-end">
          <div className="flex gap-8 mb-2">
            <div>
              <div className="text-[10px] uppercase text-zinc-500 tracking-widest">Total Moves</div>
              <div className="text-3xl font-mono text-white leading-none">{moves.toString().padStart(3, '0')}</div>
            </div>
            <div>
              <div className="text-[10px] uppercase text-zinc-500 tracking-widest">Time Alive</div>
              <div className="text-3xl font-mono text-white italic leading-none">{Math.floor(survivalTime / 60).toString().padStart(2, '0')}:{ (survivalTime % 60).toString().padStart(2, '0') }</div>
            </div>
          </div>
          <div className="w-64 h-1 bg-zinc-800 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-gradient-to-r from-orange-500 to-red-600"
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(100, (score / (highScore || 1000)) * 100)}%` }}
            />
          </div>
        </div>
      </header>

      {/* Game Over Overlay */}
      {status === GameStatus.GAME_OVER && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm"
        >
          <div className="max-w-md w-full bg-white/[0.02] border border-white/10 rounded-2xl p-12 text-center space-y-8 shadow-2xl">
            <div className="space-y-2">
              <h2 className="text-5xl font-black italic tracking-tighter text-white">GAME OVER</h2>
              <p className="text-red-500 text-[10px] uppercase tracking-[0.4em] font-bold">Terminal Hazard Detected</p>
            </div>

            <div className="grid grid-cols-2 gap-12 border-y border-white/5 py-8">
              <div className="space-y-1">
                <div className="text-[10px] uppercase text-zinc-500 tracking-widest">Score</div>
                <div className="text-4xl font-black text-white">{score}</div>
              </div>
              <div className="space-y-1">
                <div className="text-[10px] uppercase text-zinc-500 tracking-widest">Best</div>
                <div className="text-4xl font-black text-orange-500">{highScore}</div>
              </div>
            </div>

            <button 
              onClick={onRestart}
              className="w-full py-5 bg-white text-black font-black uppercase text-sm tracking-[0.3em] rounded-lg hover:bg-orange-500 transition-colors shadow-xl"
            >
              Re-Initialize
            </button>
          </div>
        </motion.div>
      )}

      {/* Start Game Prompt */}
      {status === GameStatus.IDLE && (
        <div className="flex flex-col items-center gap-10 py-12">
          <div className="grid grid-cols-2 gap-6 text-[11px] font-mono text-zinc-500 uppercase tracking-widest">
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_5px_#22d3ee]"></div>
              <span>WASD_CONTROL_ENABLED</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-orange-500 shadow-[0_0_5px_#f97316]"></div>
              <span>THERMAL_DECAY_ACTIVE</span>
            </div>
          </div>

          <button 
            onClick={onRestart}
            className="group relative px-16 py-6 bg-white/[0.03] border border-white/10 text-white font-black uppercase tracking-[0.5em] text-xl rounded-xl overflow-hidden hover:bg-white hover:text-black transition-all duration-300"
          >
            <span className="relative z-10 italic">Initialize</span>
          </button>
        </div>
      )}
    </div>
  );
}

function StatCard({ icon, label, value }: { icon: React.ReactNode, label: string, value: string | number }) {
  return (
    <div className="flex flex-col gap-2 p-4 bg-slate-900 border border-slate-800 rounded-xl">
      <div className="flex items-center gap-2 opacity-50">
        {icon}
        <span className="text-[10px] font-bold tracking-widest text-white uppercase">{label}</span>
      </div>
      <span className="text-2xl font-black text-white italic tracking-tight">{value}</span>
    </div>
  );
}
