import { useState } from 'react'
import { useNavigate } from 'react-router'

import Logo from '../Logo/Logo'
import Menu from '../Menu/Menu'
import Button from '../Button/Button'
import Icon from '../Icon/Icon'

import type {
    MenuItemProps,
} from '../MenuItem/MenuItem'

const menuItems: MenuItemProps[] = [
    {
        label: 'Главная',
        href: '/',
        icon: 'home',
    },
    {
        label: 'Герои',
        href: '/heroes',
        icon: 'users',
    },
    {
        label: 'Предметы',
        href: '/items',
        icon: 'items',
    },
    {
        label: 'Статистика',
        href: '/statistics',
        icon: 'statistics',
    },
    {
        label: 'О проекте',
        href: '/about',
        icon: 'info',
    },
]

export default function Header() {
    const navigate = useNavigate()

    const [menuOpen, setMenuOpen] = useState(false)

    function openDraft() {
        setMenuOpen(false)
        navigate('/draft')
    }

    return (
        <header
            className="
                sticky top-0 z-50
                border-b border-dota-border
                bg-dota-bg/95 backdrop-blur-xl
            "
        >
            <div
                className="
                    mx-auto flex max-w-7xl
                    items-center justify-between
                    gap-6 px-4 py-4 md:px-8
                "
            >
                <Logo />

                <nav
                    className="hidden xl:block"
                    aria-label="Основное меню"
                >
                    <Menu items={menuItems} />
                </nav>

                <div className="hidden xl:block">
                    <Button onClick={openDraft}>
                        <Icon name="swords" />
                        Анализ пика
                    </Button>
                </div>

                <button
                    type="button"
                    className="
                        rounded-lg border
                        border-dota-border
                        p-3 xl:hidden
                    "
                    onClick={() => {
                        setMenuOpen(previous => !previous)
                    }}
                    aria-label="Открыть или закрыть меню"
                    aria-expanded={menuOpen}
                >
                    <Icon
                        name={
                            menuOpen
                                ? 'close'
                                : 'menu'
                        }
                    />
                </button>
            </div>

            {menuOpen && (
                <nav
                    className="
                        space-y-4 border-t
                        border-dota-border
                        p-4 xl:hidden
                    "
                    aria-label="Мобильное меню"
                >
                    <Menu
                        items={menuItems}
                        direction="vertical"
                        onItemClick={() => {
                            setMenuOpen(false)
                        }}
                    />

                    <Button
                        onClick={openDraft}
                        className="w-full"
                    >
                        <Icon name="swords" />
                        Анализ пика
                    </Button>
                </nav>
            )}
        </header>
    )
}