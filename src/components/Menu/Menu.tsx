import MenuItem from '../MenuItem/MenuItem'

import type {
    MenuItemProps,
} from '../MenuItem/MenuItem'

interface MenuProps {
    items: MenuItemProps[]
    direction?: 'horizontal' | 'vertical'
    onItemClick?: () => void
}

export default function Menu({
    items,
    direction = 'horizontal',
    onItemClick,
}: MenuProps) {
    return (
        <ul
            className={`
                flex gap-2

                ${
                    direction === 'vertical'
                        ? 'flex-col'
                        : 'flex-row flex-wrap items-center'
                }
            `}
        >
            {items.map(item => (
                <MenuItem
                    key={item.href}
                    label={item.label}
                    href={item.href}
                    icon={item.icon}
                    onClick={() => {
                        item.onClick?.()
                        onItemClick?.()
                    }}
                />
            ))}
        </ul>
    )
}