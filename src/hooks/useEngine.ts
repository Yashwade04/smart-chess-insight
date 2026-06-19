import { isWasmSupported } from "@/lib/engine/shared";
import { UciEngine } from "@/lib/engine/uciEngine";
import { EngineName } from "@/types/enums";
import { useEffect, useState } from "react";

// Global cache of active engine to prevent multiple instances
let activeEngineInstance: UciEngine | null = null;
let activeEngineName: EngineName | null = null;
let activeEnginePromise: Promise<UciEngine> | null = null;

export const useEngine = (engineName: EngineName | undefined, active = true) => {
  const [engine, setEngine] = useState<UciEngine | null>(
    active && activeEngineName === engineName ? activeEngineInstance : null
  );

  useEffect(() => {
    if (!active || !engineName) {
      return;
    }

    if (engineName !== EngineName.Stockfish11 && !isWasmSupported()) {
      return;
    }

    let isSubscribed = true;

    const loadEngine = async () => {
      // If the active engine matches what we want, just use it
      if (activeEngineName === engineName && activeEngineInstance) {
        if (isSubscribed) setEngine(activeEngineInstance);
        return;
      }

      // If there's already a loading promise for this engine, wait for it
      if (activeEngineName === engineName && activeEnginePromise) {
        const inst = await activeEnginePromise;
        if (isSubscribed) setEngine(inst);
        return;
      }

      // Shutdown previous engine if any
      if (activeEngineInstance) {
        activeEngineInstance.shutdown();
        activeEngineInstance = null;
        activeEngineName = null;
        activeEnginePromise = null;
      }

      // Create new engine
      activeEngineName = engineName;
      activeEnginePromise = pickEngine(engineName);

      try {
        const newEngine = await activeEnginePromise;
        activeEngineInstance = newEngine;
        if (isSubscribed) setEngine(newEngine);
      } catch (error) {
        console.error("Failed to load engine:", error);
        if (activeEngineName === engineName) {
          activeEngineName = null;
          activeEnginePromise = null;
        }
      }
    };

    loadEngine();

    return () => {
      isSubscribed = false;
    };
  }, [engineName, active]);

  return engine;
};

const pickEngine = async (engine: EngineName): Promise<UciEngine> => {
  switch (engine) {
    case EngineName.Stockfish17: {
      const { Stockfish17 } = await import("@/lib/engine/stockfish17");
      return Stockfish17.create(false);
    }
    case EngineName.Stockfish17Lite: {
      const { Stockfish17 } = await import("@/lib/engine/stockfish17");
      return Stockfish17.create(true);
    }
    case EngineName.Stockfish16_1: {
      const { Stockfish16_1 } = await import("@/lib/engine/stockfish16_1");
      return Stockfish16_1.create(false);
    }
    case EngineName.Stockfish16_1Lite: {
      const { Stockfish16_1 } = await import("@/lib/engine/stockfish16_1");
      return Stockfish16_1.create(true);
    }
    case EngineName.Stockfish16: {
      const { Stockfish16 } = await import("@/lib/engine/stockfish16");
      return Stockfish16.create(false);
    }
    case EngineName.Stockfish16NNUE: {
      const { Stockfish16 } = await import("@/lib/engine/stockfish16");
      return Stockfish16.create(true);
    }
    case EngineName.Stockfish11: {
      const { Stockfish11 } = await import("@/lib/engine/stockfish11");
      return Stockfish11.create();
    }
  }
};
