/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import { 
  TileData, 
  TileState, 
  Position, 
  GameStatus, 
  DEFAULT_SETTINGS 
} from '../types';

export function useGameState() {
  const [grid, setGrid] = useState<TileData[][]>([]);
  const [playerPos, setPlayerPos] = useState<Position>({ x: 2, y: 2 });
  const [status, setStatus] = useState<GameStatus>(GameStatus.IDLE);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [moves, setMoves] = useState(0);
  const [survivalTime, setSurvivalTime] = useState(0);

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);

  const initGrid = useCallback((size: number) => {
    const newGrid: TileData[][] = [];
    for (let y = 0; y < size; y++) {
      const row: TileData[] = [];
      for (let x = 0; x < size; x++) {
        row.push({
          id: `${x}-${y}`,
          pos: { x, y },
          state: TileState.SAFE,
          heatLevel: 0,
        });
      }
      newGrid.push(row);
    }
    return newGrid;
  }, []);

  const startGame = useCallback(() => {
    const size = DEFAULT_SETTINGS.gridSize;
    setGrid(initGrid(size));
    const startPos = { x: Math.floor(size / 2), y: Math.floor(size / 2) };
    setPlayerPos(startPos);
    setScore(0);
    setMoves(0);
    setSurvivalTime(0);
    setStatus(GameStatus.PLAYING);
    startTimeRef.current = Date.now();
  }, [initGrid]);

  const gameOver = useCallback(() => {
    setStatus(GameStatus.GAME_OVER);
    if (score > highScore) setHighScore(score);
    if (timerRef.current) clearInterval(timerRef.current);
  }, [score, highScore]);

  const movePlayer = useCallback((dx: number, dy: number) => {
    if (status !== GameStatus.PLAYING) return;

    setPlayerPos((prev) => {
      const nx = prev.x + dx;
      const ny = prev.y + dy;

      // Bounds check
      if (nx < 0 || nx >= DEFAULT_SETTINGS.gridSize || ny < 0 || ny >= DEFAULT_SETTINGS.gridSize) {
        return prev;
      }

      const targetTile = grid[ny][nx];
      
      // Collision with danger
      if (targetTile.state === TileState.DANGER) {
        gameOver();
        return prev;
      }

      // Valid move
      setMoves(m => m + 1);
      setScore(s => s + 10);

      // Heat up original tile
      setGrid(currentGrid => {
        const nextGrid = currentGrid.map(row => row.map(tile => ({ ...tile })));
        const oldTile = nextGrid[prev.y][prev.x];
        
        // Progression: SAFE -> WARM -> HOT -> DANGER
        if (oldTile.state === TileState.SAFE) oldTile.state = TileState.WARM;
        else if (oldTile.state === TileState.WARM) oldTile.state = TileState.HOT;
        else if (oldTile.state === TileState.HOT) oldTile.state = TileState.DANGER;
        
        oldTile.heatLevel = Math.min(1, oldTile.heatLevel + 0.34);
        oldTile.lastSteppedAt = Date.now();
        
        return nextGrid;
      });

      return { x: nx, y: ny };
    });
  }, [status, grid, gameOver]);

  // Heat progression over time
  useEffect(() => {
    if (status === GameStatus.PLAYING) {
      timerRef.current = setInterval(() => {
        setSurvivalTime(Math.floor((Date.now() - startTimeRef.current) / 1000));
        
        setGrid(currentGrid => {
          let dangerNearby = false;
          const nextGrid = currentGrid.map(row => {
            return row.map(tile => {
              if (tile.state === TileState.DANGER) return tile;
              
              // Natural heat decay or growth? 
              // In this game, tiles stay hot once stepped on, or get hotter over time if nearby is hot?
              // Let's stick to the prompt: Stepped tiles heat up. 
              // Maybe add a slow "ambient" heat for difficulty.
              
              const isOccupied = tile.pos.x === playerPos.x && tile.pos.y === playerPos.y;
              if (isOccupied && tile.state === TileState.DANGER) {
                dangerNearby = true;
              }

              return tile;
            });
          });
          
          if (dangerNearby) gameOver();
          return nextGrid;
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [status, playerPos, gameOver]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
        case 'w': movePlayer(0, -1); break;
        case 'ArrowDown':
        case 's': movePlayer(0, 1); break;
        case 'ArrowLeft':
        case 'a': movePlayer(-1, 0); break;
        case 'ArrowRight':
        case 'd': movePlayer(1, 0); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [movePlayer]);

  return {
    grid,
    playerPos,
    status,
    score,
    highScore,
    moves,
    survivalTime,
    startGame,
    movePlayer,
  };
}
