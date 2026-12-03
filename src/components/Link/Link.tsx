import { Link as RouterLink } from 'react-router'
import type { ReactNode } from 'react'

interface LinkProps {
    children: ReactNode
    href: string
    external?: boolean
    className?: string
}

export default function Link({
    children,
    href,
    external = false,
    className = '',
}: LinkProps) {
    const styles = `
        text-dota-gold
        hover:text-white
        transition-colors
        ${className}
    `

    if (external) {
        return (
            <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles}
            >
                {children}
            </a>
        )
    }

    return (
        <RouterLink
            to={href}
            className={styles}
        >
            {children}
        </RouterLink>
    )
}