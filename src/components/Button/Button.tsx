import type {
    ReactNode,
    MouseEventHandler,
} from 'react'

type ButtonVariant =
    | 'primary'
    | 'secondary'
    | 'outline'
    | 'danger'
    | 'ghost'

interface ButtonProps {
    children: ReactNode
    onClick?: MouseEventHandler<HTMLButtonElement>
    variant?: ButtonVariant
    disabled?: boolean
    className?: string
    type?: 'button' | 'submit' | 'reset'
}

const variants: Record<ButtonVariant, string> = {
    primary: 'bg-dota-red text-white hover:bg-red-700',

    secondary: 'bg-dota-panel text-white hover:bg-slate-700',

    outline: 'border border-dota-border text-white hover:border-dota-red',

    danger: 'bg-red-800 text-white hover:bg-red-900',

    ghost: 'bg-transparent text-dota-muted hover:text-white hover:bg-white/5',
}

export default function Button({
    children,
    onClick,
    variant = 'primary',
    disabled = false,
    className = '',
    type = 'button',
}: ButtonProps) {
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`
                inline-flex items-center justify-center
                gap-2 rounded-lg px-5 py-2.5
                font-semibold transition-all duration-200
                disabled:cursor-not-allowed
                disabled:opacity-50
                ${variants[variant]}
                ${className}
            `}
        >
            {children}
        </button>
    )
}