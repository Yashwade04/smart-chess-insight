import { EngineWorker } from "@/types/engine";

export const getEngineWorker = (enginePath: string): EngineWorker => {
  if (typeof window === "undefined") {
    return {
      uci: () => {},
      listen: () => null,
      terminate: () => {},
    };
  }

  const worker = new window.Worker(enginePath);

  const engineWorker: EngineWorker = {
    uci: (command: string) => worker.postMessage(command),
    listen: () => null,
    terminate: () => worker.terminate(),
  };

  worker.onmessage = (event) => {
    engineWorker.listen(event.data);
  };

  return engineWorker;
};
