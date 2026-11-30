import type { ReactNode } from 'react'

interface MainProps {
    children: ReactNode
}

export default function Main({
    children,
}: MainProps) {
    return (
        <main className="flex-1">
            {children}
        </main>
    )
}