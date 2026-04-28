/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum TileState {
  SAFE = 'safe',
  WARM = 'warm',
  HOT = 'hot',
  DANGER = 'danger',
}

export interface Position {
  x: number;
  y: number;
}

export interface TileData {
  id: string;
  pos: Position;
  state: TileState;
  heatLevel: number; // 0 to 1
  lastSteppedAt?: number;
}

export enum GameStatus {
  IDLE = 'idle',
  PLAYING = 'playing',
  GAME_OVER = 'game_over',
}

export interface GameSettings {
  gridSize: number;
  heatDuration: number; // ms until transition to next state
  maxHeatLevel: number;
  tickRate: number; // ms per logic tick
}

export const DEFAULT_SETTINGS: GameSettings = {
  gridSize: 5,
  heatDuration: 3000,
  maxHeatLevel: 100,
  tickRate: 100,
};
