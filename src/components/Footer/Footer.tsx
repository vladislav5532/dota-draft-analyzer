import Logo from '../Logo/Logo'
import Menu from '../Menu/Menu'
import Link from '../Link/Link'
import Icon from '../Icon/Icon'
import Text from '../Text/Text'
import Title from '../Title/Title'

import type {
    MenuItemProps,
} from '../MenuItem/MenuItem'

const footerItems: MenuItemProps[] = [
    {
        label: 'Главная',
        href: '/',
    },
    {
        label: 'Герои',
        href: '/heroes',
    },
    {
        label: 'Предметы',
        href: '/items',
    },
    {
        label: 'Анализ пика',
        href: '/draft',
    },
    {
        label: 'О проекте',
        href: '/about',
    },
    {
        label: 'Контакты',
        href: '/contacts',
    },
]

export default function Footer() {
    return (
        <footer
            className="
                border-t border-dota-border
                bg-dota-panel
            "
        >
            <div
                className="
                    mx-auto grid max-w-7xl
                    grid-cols-1 gap-10
                    px-6 py-12 md:grid-cols-3
                "
            >
                <div className="space-y-4">
                    <Logo />

                    <Text
                        variant="muted"
                        className="text-sm"
                    >
                        Информационно-аналитическая
                        платформа по Dota 2.
                        Изучайте героев, предметы
                        и анализируйте составы команд.
                    </Text>
                </div>

                <div>
                    <Title
                        level={4}
                        className="mb-4"
                    >
                        Навигация
                    </Title>

                    <Menu
                        items={footerItems}
                        direction="vertical"
                    />
                </div>

                <div className="space-y-4">
                    <Title level={4}>
                        Полезные ссылки
                    </Title>

                    <div className="flex flex-col gap-3">
                        <Link
                            href="https://www.dota2.com/"
                            external
                        >
                            Официальный сайт Dota 2
                        </Link>

                        <Link
                            href="https://www.opendota.com/"
                            external
                        >
                            OpenDota
                        </Link>

                        <Link
                            href="https://github.com/odota"
                            external
                            className="flex items-center gap-2"
                        >
                            <Icon name="github" />

                            OpenDota GitHub
                        </Link>

                        <Link
                            href="/contacts"
                            className="flex items-center gap-2"
                        >
                            <Icon name="mail" />

                            Контакты разработчика
                        </Link>
                    </div>
                </div>
            </div>

            <div
                className="
                    border-t border-dota-border
                    px-4 py-5 text-center
                "
            >
                <Text
                    variant="muted"
                    className="text-sm"
                >
                    © {new Date().getFullYear()}
                    {' '}Dota Draft Analyzer.
                    Учебный проект.
                </Text>

                <Text
                    variant="muted"
                    className="mt-2 text-xs"
                >
                    Dota 2 принадлежит Valve Corporation.
                    Проект не связан с Valve.
                </Text>
            </div>
        </footer>
    )
}