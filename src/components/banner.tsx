import { useState } from "react"

export default function Banner() {
    const [isConnected, setIsConnected] = useState(false);
    return (
        <header className="w-full border-b border-gray-200 bg-white">
            <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

                {/* Logo */}
                <div className="text-xl font-bold tracking-tight">
                    Chess <span className="text-blue-600">EndGame</span>
                </div>

                {/* Navigation */}
                <div className="flex items-center gap-8">
                    <a href="/play" className="nav-link">Play</a>
                    <a href="/training" className="nav-link">Training</a>
                    <a href="/analysis" className="nav-link">Analysis</a>
                </div>

                {/* Account */}
                <div className="flex items-center gap-8">
                    <a href="/premium" className="text-yellow-600 font-semibold hover:text-yellow-700">Premium</a>

                    {isConnected ? (
                        <button>Marvinfpl</button>
                    ): (
                        <button onClick={() => setIsConnected(true)} className="flex items-center justify-center px-15 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition center">Login/SignUp</button>
                    )}
                </div>
            </nav>
        </header>
    )
}