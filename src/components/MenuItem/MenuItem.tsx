import { NavLink } from 'react-router'

import Icon from '../Icon/Icon'
import type { IconName } from '../Icon/Icon'

export interface MenuItemProps {
    label: string
    href: string
    icon?: IconName
    onClick?: () => void
}

export default function MenuItem({
    label,
    href,
    icon,
    onClick,
}: MenuItemProps) {
    return (
        <li>
            <NavLink
                to={href}
                end={href === '/'}
                onClick={onClick}
                className={({ isActive }) => `
                    flex items-center gap-2
                    rounded-lg px-3 py-2
                    text-sm transition-colors

                    ${
                        isActive
                            ? 'text-cyan-400 font-bold bg-white/5'
                            : 'text-dota-muted hover:text-white'
                    }
                `}
            >
                {icon && (
                    <Icon
                        name={icon}
                        size={17}
                    />
                )}

                {label}
            </NavLink>
        </li>
    )
}