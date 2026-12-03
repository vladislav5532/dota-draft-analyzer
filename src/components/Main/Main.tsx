import type { ReactNode } from 'react'

interface MainProps {
    children: ReactNode
}

export default function Main({
    children,
}: MainProps) {
    return (
        <main
            id="main-content"
            tabIndex={-1}
            className="min-w-0 flex-1"
        >
            {children}
        </main>
    )
}