import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import type { Dispatch, PropsWithChildren } from 'react';
import {
  reduceGameState,
  type GameAction,
  type GameState,
} from '../../domain/game/gameState';
import { loadGameState, saveGameState } from '../../infrastructure/persistence/gameStorage';

interface GameContextValue {
  state: GameState;
  dispatch: Dispatch<GameAction>;
  reset: () => void;
}

const GameContext = createContext<GameContextValue | null>(null);

export function GameProvider({ children }: PropsWithChildren) {
  const [state, dispatch] = useReducer(reduceGameState, undefined, () => loadGameState());

  useEffect(() => {
    saveGameState(state);
  }, [state]);

  const value = useMemo<GameContextValue>(
    () => ({
      state,
      dispatch,
      reset: () => dispatch({ type: 'game/reset' }),
    }),
    [state],
  );

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame(): GameContextValue {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame phải được sử dụng bên trong GameProvider.');
  }
  return context;
}
