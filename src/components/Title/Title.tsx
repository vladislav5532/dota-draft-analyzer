import type { ReactNode } from 'react'

type TitleLevel = 1 | 2 | 3 | 4 | 5 | 6

interface TitleProps {
    children: ReactNode
    level?: TitleLevel
    className?: string
}

const sizes: Record<TitleLevel, string> = {
    1: 'text-4xl md:text-5xl',
    2: 'text-3xl md:text-4xl',
    3: 'text-2xl',
    4: 'text-xl',
    5: 'text-lg',
    6: 'text-base',
}

const tags = {
    1: 'h1',
    2: 'h2',
    3: 'h3',
    4: 'h4',
    5: 'h5',
    6: 'h6',
} as const

export default function Title({
    children,
    level = 2,
    className = '',
}: TitleProps) {
    const Tag = tags[level]

    return (
        <Tag
            className={`
                font-bold tracking-tight
                ${sizes[level]}
                ${className}
            `}
        >
            {children}
        </Tag>
    )
}