export default function App() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-dota-bg">
            <h1 className="text-5xl font-bold text-dota-red">
                Dota Draft Analyzer
            </h1>

            <p className="mt-5 text-xl text-dota-muted">
                React + TypeScript + Tailwind CSS + SCSS
            </p>

            <button
                className="
                    mt-8 rounded-lg bg-dota-red
                    px-6 py-3 font-bold text-white
                    transition-colors hover:bg-red-700
                "
            >
                Начать
            </button>
        </div>
    )
}