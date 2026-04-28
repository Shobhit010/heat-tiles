/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

export function Player() {
  return (
    <motion.div
      layoutId="player"
      className="w-5 h-5 md:w-6 md:h-6 bg-cyan-400 rounded-sm shadow-[0_0_20px_#22d3ee] border border-white z-10 rotate-45"
      initial={{ scale: 0, rotate: 0 }}
      animate={{ scale: 1, rotate: 45 }}
      transition={{ 
        type: 'spring',
        stiffness: 300,
        damping: 20
      }}
    >
      <div className="w-full h-full bg-cyan-200/50 rounded-sm animate-pulse" />
    </motion.div>
  );
}
