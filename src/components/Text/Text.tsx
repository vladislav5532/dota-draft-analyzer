import type { ReactNode } from 'react'

type TextVariant =
    | 'default'
    | 'muted'
    | 'success'
    | 'danger'
    | 'gold'

interface TextProps {
    children: ReactNode
    variant?: TextVariant
    className?: string
}

const variants: Record<TextVariant, string> = {
    default: 'text-dota-text',
    muted: 'text-dota-muted',
    success: 'text-radiant',
    danger: 'text-dire',
    gold: 'text-dota-gold',
}

export default function Text({
    children,
    variant = 'default',
    className = '',
}: TextProps) {
    return (
        <p
            className={`
                leading-relaxed
                ${variants[variant]}
                ${className}
            `}
        >
            {children}
        </p>
    )
}