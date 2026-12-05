import { useEffectEvent, useLayoutEffect, useRef } from 'react';
import { mountStepPlayers } from './step-player.js';

export function useWalkthroughs(rootRef, stop, page, onStep) {
  const players = useRef(null);
  const notifyStep = useEffectEvent(onStep);

  useLayoutEffect(() => {
    if (!stop) return;
    const controller = mountStepPlayers(rootRef.current, notifyStep);
    players.current = controller;
    return () => {
      controller.destroy();
      players.current = null;
    };
  }, [rootRef, stop, page]);

  return players;
}
