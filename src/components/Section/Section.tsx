import type { ReactNode } from 'react'

import Title from '../Title/Title'
import Text from '../Text/Text'

interface SectionProps {
    title?: string
    description?: string
    children: ReactNode
    className?: string
}

export default function Section({
    title,
    description,
    children,
    className = '',
}: SectionProps) {
    return (
        <section
            className={`
                mx-auto w-full max-w-7xl
                px-4 py-10 md:px-8
                ${className}
            `}
        >
            {title && (
                <Title
                    level={2}
                    className="mb-3"
                >
                    {title}
                </Title>
            )}

            {description && (
                <Text
                    variant="muted"
                    className="mb-8"
                >
                    {description}
                </Text>
            )}

            {children}
        </section>
    )
}