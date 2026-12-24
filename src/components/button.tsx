interface PlayButtonProp {
    onStart: () => void,
}

export function PlayButton({ onStart }: PlayButtonProp) {
    return (
        <button onClick={onStart} className="play">Play</button>
    )
}

interface ResignButtonProp {
    onResign: () => void,
}

export function ResignButton({ onResign }: ResignButtonProp) {
    return (
        <button onClick={onResign} className="resign">Resign</button>
    )
}