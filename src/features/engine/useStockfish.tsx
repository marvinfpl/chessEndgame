import {useEffect, useRef} from 'react';
import {StockfishEngine} from './stockfishEngine';


export function useStockfish(elo: number) {
    const ref = useRef<StockfishEngine | null>(null);
    useEffect(() => {
        const engine = new StockfishEngine();
        ref.current = engine;
        return () => {
            engine.destroy();
            ref.current = null;
        }
    }, []);

    useEffect(() => {
        ref.current?.setElo(elo);
    }, [elo]);
    return ref;
}