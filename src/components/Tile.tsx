/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { TileData, TileState } from '../types';

interface TileProps {
  data: TileData;
  isPlayerOn: boolean;
}

const stateColors = {
  [TileState.SAFE]: 'bg-white/[0.03] border-white/5 shadow-inner',
  [TileState.WARM]: 'bg-orange-500/20 border-orange-500/40 shadow-[inset_0_0_15px_rgba(249,115,22,0.2)]',
  [TileState.HOT]: 'bg-orange-600/40 border-orange-600/60 shadow-[inset_0_0_15px_rgba(234,88,12,0.3)]',
  [TileState.DANGER]: 'bg-red-600/40 border-red-500 shadow-[inset_0_0_20px_rgba(220,38,38,0.4)]',
};

const stateGlow = {
  [TileState.SAFE]: 'transparent',
  [TileState.WARM]: 'rgba(249, 115, 22, 0.1)',
  [TileState.HOT]: 'rgba(234, 88, 12, 0.2)',
  [TileState.DANGER]: 'rgba(220, 38, 38, 0.3)',
};

export function Tile({ data, isPlayerOn }: TileProps) {
  const isDanger = data.state === TileState.DANGER;

  return (
    <motion.div
      layout
      id={`tile-${data.id}`}
      className={`relative w-full aspect-square rounded border transition-colors duration-500 ${stateColors[data.state]}`}
      initial={false}
      animate={{
        scale: isPlayerOn ? 1.05 : 1,
      }}
    >
      {/* Heat Glow Effect */}
      <AnimatePresence>
        {data.state !== TileState.SAFE && (
          <motion.div
            className="absolute inset-0 rounded-lg pointer-events-none"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ 
              opacity: 1, 
              scale: 1,
              backgroundColor: stateGlow[data.state]
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          />
        )}
      </AnimatePresence>

      {/* Cracked texture / Details for Danger state */}
      {isDanger && (
        <motion.div 
          className="absolute inset-0 opacity-30 pointer-events-none overflow-hidden"
          initial={{ rotate: 0 }}
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          <svg className="w-full h-full" viewBox="0 0 100 100">
            <path d="M10,10 L30,40 L10,70" stroke="white" fill="none" strokeWidth="0.5" />
            <path d="M90,20 L60,50 L80,80" stroke="white" fill="none" strokeWidth="0.5" />
            <path d="M40,10 L50,30 L30,50" stroke="white" fill="none" strokeWidth="0.5" />
          </svg>
        </motion.div>
      )}

      {/* Heat Ripple when player steps */}
      {isPlayerOn && data.state !== TileState.SAFE && (
        <motion.div
          className="absolute inset-0 border-2 border-orange-400 rounded-lg"
          initial={{ opacity: 1, scale: 1 }}
          animate={{ opacity: 0, scale: 1.5 }}
          transition={{ duration: 0.6, repeat: Infinity }}
        />
      )}
    </motion.div>
  );
}
