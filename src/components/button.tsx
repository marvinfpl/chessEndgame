interface PlayButtonProp {
    onStart: () => void,
}

export default function PlayButton({ onStart }: PlayButtonProp) {
    return (
        <button onClick={onStart} className="play">Play</button>
    )
}