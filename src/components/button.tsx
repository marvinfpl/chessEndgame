interface PlayButtonProp {
    onStart: () => void,
    onGame: boolean,
}

export default function PlayButton({ onStart, onGame }: PlayButtonProp) {
    return ( onGame ? (
        <button onClick={onStart} className="giveup">Give up</button>
    ) : (
        <button onClick={onStart} className="play">Play</button>
        )
    )
}