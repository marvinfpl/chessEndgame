interface EloSliderProps {
    elo: number,
    onChange: (elo: number) => void,
}

export default function EloSlider({ elo, onChange}: EloSliderProps) {
    return (
        <div>
            <div>
                <label>Stockfish Elo</label>
                <span> {elo} </span>
            </div>
            <input type="range" min={1320} max={3190} step={10} value={elo} onChange={(e) => onChange(Number(e.target.value))}/>
            <div>
                <span>1320</span>
                <span>2000</span>
                <span>2600</span>
                <span>3190</span>
            </div>
        </div>
    )
}