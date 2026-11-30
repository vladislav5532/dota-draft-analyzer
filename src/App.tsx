import {
    createBrowserRouter,
    RouterProvider,
    useLocation,
} from 'react-router'

import RootLayout from './components/RootLayout/RootLayout'
import Section from './components/Section/Section'
import Title from './components/Title/Title'
import Text from './components/Text/Text'
import Card from './components/Card/Card'
import Button from './components/Button/Button'
import Icon from './components/Icon/Icon'
import Avatar from './components/Avatar/Avatar'
import Tooltip from './components/Tooltip/Tooltip'

function Preview() {
    const location = useLocation()

    return (
        <Section className="py-16">
            <Title
                level={1}
                className="text-dota-red"
            >
                Dota Draft Analyzer
            </Title>

            <Text
                variant="muted"
                className="mt-4 mb-8"
            >
                Проверка компонентов сайта.
                Текущий маршрут: {location.pathname}
            </Text>

            <div
                className="
                    grid grid-cols-1
                    gap-6 md:grid-cols-3
                "
            >
                <Card
                    title="Герои"
                    description="Будущий каталог героев Dota 2"
                >
                    <Icon
                        name="users"
                        size={48}
                        className="text-dota-red"
                    />

                    <Button
                        className="w-full"
                        onClick={() => {
                            alert('Компонент Button работает!')
                        }}
                    >
                        Проверить кнопку
                    </Button>
                </Card>

                <Card
                    title="Предметы"
                    description="Будущий каталог предметов"
                >
                    <Icon
                        name="items"
                        size={48}
                        className="text-dota-gold"
                    />

                    <Tooltip text="Компонент Tooltip работает">
                        <Button variant="outline">
                            Наведи курсор
                        </Button>
                    </Tooltip>
                </Card>

                <Card
                    title="Разработчик"
                    description="Проверка компонента Avatar"
                >
                    <Avatar
                        name="Dota Developer"
                        size={80}
                    />

                    <Text variant="success">
                        Компоненты подключены
                    </Text>
                </Card>
            </div>
        </Section>
    )
}

const router = createBrowserRouter([
    {
        path: '/',
        element: <RootLayout />,

        children: [
            {
                index: true,
                element: <Preview />,
            },
            {
                path: '*',
                element: <Preview />,
            },
        ],
    },
])

export default function App() {
    return <RouterProvider router={router} />
}