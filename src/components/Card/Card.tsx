import type { ReactNode } from 'react'

import Image from '../Image/Image'
import Title from '../Title/Title'
import Text from '../Text/Text'

import styles from './Card.module.scss'

interface CardProps {
    title: string
    description?: string
    image?: string
    children?: ReactNode
    className?: string
}

export default function Card({
    title,
    description,
    image,
    children,
    className = '',
}: CardProps) {
    return (
        <article
            className={`
                ${styles.card}
                ${className}
            `}
        >
            {image && (
                <Image
                    src={image}
                    alt={title}
                    className="aspect-video w-full"
                />
            )}

            <div className="space-y-3 p-5">
                <Title level={3}>
                    {title}
                </Title>

                {description && (
                    <Text variant="muted">
                        {description}
                    </Text>
                )}

                {children}
            </div>
        </article>
    )
}