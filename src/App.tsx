/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useGameState } from './hooks/useGameState';
import { TileState, GameStatus } from './types';
import { Tile } from './components/Tile';
import { Player } from './components/Player';
import { HUD } from './components/HUD';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const {
    grid,
    playerPos,
    status,
    score,
    highScore,
    moves,
    survivalTime,
    startGame,
  } = useGameState();

  const isPlaying = status === GameStatus.PLAYING;

  return (
    <div className="min-h-screen bg-[#050505] text-[#e0e0e0] font-sans relative overflow-hidden flex flex-col p-8 selection:bg-orange-500 selection:text-black">
      {/* Decorative Background elements from theme */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-600 rounded-full blur-[120px] animate-glow"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-red-700 rounded-full blur-[120px] animate-glow" style={{ animationDelay: '-5s' }}></div>
      </div>

      <div className="max-w-[1280px] w-full mx-auto flex-1 flex flex-col relative z-10">
        {/* HUD Area (Header integration) */}
        <HUD 
          score={score} 
          highScore={highScore} 
          survivalTime={survivalTime} 
          moves={moves} 
          status={status}
          onRestart={startGame}
        />

        {/* Main Game Layout Columns */}
        <main className="flex-1 grid grid-cols-1 lg:grid-cols-[240px_1fr_240px] gap-12 mt-8">
          
          {/* Left Panel: Stats & State */}
          <aside className="hidden lg:flex flex-col gap-6">
            <div className="p-4 border border-white/5 bg-white/[0.02] rounded-xl">
              <h3 className="text-[10px] uppercase text-zinc-500 mb-4 tracking-widest border-b border-white/10 pb-2 italic">Spatial Integrity</h3>
              <div className="space-y-4 font-mono text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-zinc-500 text-[10px] uppercase tracking-wider">Grid Size</span>
                  <span>{grid.length} &times; {grid.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-zinc-500 text-[10px] uppercase tracking-wider">Hazard Level</span>
                  <span className="text-orange-400 italic">Level {Math.floor(score / 100) + 1}</span>
                </div>
                <div className="flex justify-between items-center text-red-500">
                  <span className="text-zinc-500 text-[10px] uppercase tracking-wider">Density</span>
                  <span>{grid.length > 0 ? Math.floor((grid.flat().filter(t => t.state !== TileState.SAFE).length / (grid.length * grid.length)) * 100) : 0}%</span>
                </div>
              </div>
            </div>

            <div className="p-4 border border-white/5 bg-white/[0.02] rounded-xl">
              <h3 className="text-[10px] uppercase text-zinc-500 mb-4 tracking-widest border-b border-white/10 pb-2 italic">Node Signature</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-white/5 border border-white/10 rounded-sm"></div>
                  <span className="text-[10px] uppercase tracking-wider text-zinc-400">Stable / Dormant</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-orange-500/20 border border-orange-500/50 rounded-sm"></div>
                  <span className="text-[10px] uppercase tracking-wider text-zinc-400">Activated</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-red-600/40 border border-red-500 rounded-sm shadow-[0_0_10px_rgba(239,68,68,0.3)]"></div>
                  <span className="text-[10px] uppercase tracking-wider text-red-400 font-bold">Hazard</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Center: The Grid */}
          <section className="flex flex-col justify-center items-center gap-8 min-h-[500px]">
            <AnimatePresence mode="wait">
              {isPlaying ? (
                <motion.div 
                  key="grid"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, filter: 'blur(10px)' }}
                  className="relative p-3 bg-white/[0.01] border border-white/5 rounded-2xl shadow-inner backdrop-blur-sm"
                >
                  <div 
                    className="grid gap-3"
                    style={{ 
                      gridTemplateColumns: `repeat(${grid.length}, 1fr)`,
                      width: 'min(85vw, 450px)',
                      height: 'min(85vw, 450px)'
                    }}
                  >
                    {grid.map((row, y) => 
                      row.map((tile, x) => (
                        <div key={tile.id} className="relative w-full h-full">
                          <Tile 
                            data={tile} 
                            isPlayerOn={playerPos.x === x && playerPos.y === y} 
                          />
                          
                          {playerPos.x === x && playerPos.y === y && (
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                              <Player />
                            </div>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="start"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center space-y-4"
                >
                  <p className="text-zinc-500 font-mono text-[11px] uppercase tracking-[0.4em] animate-pulse">
                    Waiting for Neural Link...
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </section>

          {/* Right Panel: Objectives & Keys */}
          <aside className="hidden lg:flex flex-col justify-between">
            <div className="space-y-6">
              <div className="p-4 border-l-2 border-cyan-400 bg-cyan-400/5 rounded-r-xl">
                <h4 className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest mb-2">Current Directive</h4>
                <p className="text-sm text-zinc-400 leading-relaxed italic">Synchronize movement patterns. Avoid thermal node exhaustion. Maintain survival window.</p>
              </div>

              <div className="p-4 bg-white/[0.02] border border-white/5 rounded-xl">
                <h3 className="text-[10px] uppercase text-zinc-500 mb-4 tracking-widest border-b border-white/10 pb-2 italic">Systems Status</h3>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                  <span className="text-[10px] text-zinc-400 uppercase tracking-widest">Network Online</span>
                </div>
              </div>
            </div>

            <div className="p-4 text-center space-y-4">
              <div className="text-[10px] uppercase text-zinc-500 tracking-widest font-bold">Input Bindings</div>
              <div className="flex flex-col gap-2">
                <div className="px-3 py-2 bg-white/5 rounded border border-white/5 text-[10px] text-zinc-400 uppercase tracking-tighter">
                  WASD — DIRECTIONAL
                </div>
                <div className="px-3 py-2 bg-white/5 rounded border border-white/5 text-[10px] text-zinc-400 uppercase tracking-tighter">
                  R — RESET_LINK
                </div>
              </div>
            </div>
          </aside>
        </main>

        {/* Footer Navigation / Keys */}
        <footer className="mt-8 flex flex-col md:flex-row items-center justify-between border-t border-white/5 pt-6 gap-6">
          <div className="flex items-center gap-8">
            <div className="flex gap-1 items-end h-8">
              {[...Array(6)].map((_, i) => (
                <motion.div 
                  key={i}
                  className={`w-1 bg-zinc-700 ${i === 2 || i === 3 ? 'bg-orange-500' : ''}`}
                  animate={{ height: [8, 20, 12, 32, 16][i % 5] || 16 }}
                  transition={{ duration: 1, repeat: Infinity, alternate: true, delay: i * 0.1 }}
                />
              ))}
            </div>
            <div className="text-[10px] uppercase text-zinc-500 tracking-[0.2em] italic">Frequency 440hz.02 Stable</div>
          </div>
          
          <div className="text-right">
            <p className="text-[9px] uppercase text-zinc-600 tracking-[0.3em]">Survivor Interface v4.0.21 // Deep Obsidian Architecture</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
