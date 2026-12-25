import {useEffect, useRef} from 'react';
import {StockfishEngine} from './stockfishEngine';


export function useStockfish(skillLevel: number) {
    const ref = useRef<StockfishEngine | null>(null);
    useEffect(() => {
        const engine = new StockfishEngine();
        engine.setSkillLevel(skillLevel);
        ref.current = engine;
        return () => {
            engine.destroy();
            ref.current = null;
        }
    }, [skillLevel]);
    return ref;
}