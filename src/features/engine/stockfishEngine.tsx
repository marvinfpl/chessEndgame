const ENGINE_URL = "/stockfish-19-lite-single.js";

export class StockfishEngine {
    private worker: Worker;
    private ready: Promise<void>;
    private listeners = new Set<(line: string) => void>();
    private rejecters = new Set<(error: Error) => void>();
    private elo = 1800;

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
        this.ready.catch(() => {});
    }

    private waitFor(prefix: string, timeoutMs: number = 15000): Promise<string> { // add time out
        return new Promise((resolve, reject) => {
            const cleanup = () => {
                this.listeners.delete(listener);
                this.rejecters.delete(fail);
                clearTimeout(timer);
            };
            const listener = (line: string) => {
                if (line.startsWith(prefix)) { cleanup(); resolve(line);};
            };
            const fail = (error: Error) => { cleanup(); reject(error)};
            const timer = setTimeout(() => fail(new Error(`Stockfish: timeout (${prefix})`)), timeoutMs);
            this.listeners.add(listener);
            this.rejecters.add(fail);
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

    setElo(elo: number) {
        this.elo = elo;
    }

    async getBestMove(fen: string, moveTimeMs=500): Promise<string> {
        await this.ready;
        const best = this.waitFor("bestmove", moveTimeMs + 10_000);
        this.worker.postMessage("setoption name UCI_LimitStrength value true");
        this.worker.postMessage(`setoption name UCI_Elo value ${this.elo}`);
        this.worker.postMessage(`position fen ${fen}`);
        this.worker.postMessage(`go movetime ${moveTimeMs}`);
        const line = await best;
        return line.split(" ")[1];
    }

    destroy() {
        this.rejecters.forEach((fail) => fail(new Error("Stockfish engine destroyed")));
        this.worker.terminate();
    }
}