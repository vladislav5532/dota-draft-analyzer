import type { ReactNode } from 'react'

interface AppProps {
    children: ReactNode
}

export default function App({
    children,
}: AppProps) {
    return (
        <div className="min-h-screen bg-dota-bg text-dota-text">
            {children}
        </div>
    )
}