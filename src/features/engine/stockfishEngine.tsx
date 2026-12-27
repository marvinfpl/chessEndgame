const ENGINE_URL = "/stockfish-19-lite-single.js";

export class StockfishEngine {
    private worker: Worker;
    private ready: Promise<void>;
    private listeners = new Set<(line: string) => void>();

    constructor() {
        this.worker = new Worker(ENGINE_URL);
        this.worker.onmessage = (e: MessageEvent) => {
            const line = String(e.data);
            this.listeners.forEach((l) => l(line));
        };
        this.worker.onerror = (error) => {
            console.error("Stockfish Worker error:", error);
        };
        this.ready = this.init();
    }

    private waitFor(prefix: string): Promise<string> { // add time out
        return new Promise((resolve) => {
            const listener = (line: string) => {
                if (line.startsWith(prefix)) {
                    this.listeners.delete(listener);
                    resolve(line);
                }
            };
            this.listeners.add(listener);
        });
    }

    private async init() {
        const uciok = this.waitFor("uciok");
        this.worker.postMessage("uci");
        await uciok;
        const readyok = this.waitFor("readyok");
        this.worker.postMessage("isready");
        await readyok;
    }

    async setSkillLevel(elo: number) {
        await this.ready;
        this.worker.postMessage(`setoption name UCI_LimitStrength value true`);
        this.worker.postMessage(`setoption name UCI_Elo value ${elo}`);
    }

    async getBestMove(fen: string, moveTimeMs=500): Promise<string> {
        await this.ready;
        const best = this.waitFor("bestmove");
        this.worker.postMessage(`position fen ${fen}`);
        this.worker.postMessage(`go movetime ${moveTimeMs}`);
        const line = await best;
        return line.split(" ")[1];
    }

    destroy() {
        this.worker.terminate();
    }
}