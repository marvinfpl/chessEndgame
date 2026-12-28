interface EloSliderProps {
    elo: number,
    onChange: (elo: number) => void,
}

export default function EloSlider({ elo, onChange}: EloSliderProps) {
    return (
        <div className="w-full space-y-3">
            <div className="flex justify-between items-center">
                <label className="text-sm font-medium" htmlFor="elo">Stockfish Elo</label>
                <span className="text-lg font-bold tabular-nums"> {elo} </span>
            </div>
            <input id="elo" type="range" min={1320} max={3190} step={10} value={elo} onChange={(e) => onChange(Number(e.target.value))} onPointerUp={(e) => e.currentTarget.blur()}/>
            <div className="flex justify-between text-xs text-gray-500">
                <span>1320</span>
                <span>2000</span>
                <span>2600</span>
                <span>3190</span>
            </div>
        </div>
    )
}