import { useId } from 'react'
import type { ReactNode } from 'react'

interface TooltipProps {
    children: ReactNode
    text: string
}

export default function Tooltip({
    children,
    text,
}: TooltipProps) {
    const id = useId()

    return (
        <span
            className="group relative inline-flex"
            tabIndex={0}
            aria-describedby={id}
        >
            {children}

            <span
                id={id}
                role="tooltip"
                className="
                    pointer-events-none
                    absolute bottom-full left-1/2
                    z-50 mb-2
                    w-max max-w-60
                    -translate-x-1/2
                    rounded-md border
                    border-dota-border
                    bg-dota-panel px-3 py-2
                    text-xs text-white
                    opacity-0 shadow-xl
                    transition-opacity
                    group-hover:opacity-100
                    group-focus-within:opacity-100
                "
            >
                {text}
            </span>
        </span>
    )
}