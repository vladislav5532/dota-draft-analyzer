import Section from '../../components/Section/Section'
import Card from '../../components/Card/Card'
import Text from '../../components/Text/Text'
import Title from '../../components/Title/Title'
import Icon from '../../components/Icon/Icon'
import Link from '../../components/Link/Link'

const technologies = [
    'React',
    'TypeScript',
    'Vite',
    'React Router',
    'Tailwind CSS',
    'SCSS',
    'OpenDota API',
    'DotaConstants',
    'LocalStorage',
    'Vitest',
    'ООП',
    'Git Flow',
]

const features = [
    {
        title: 'Каталог героев',
        description: 'Характеристики, способности и игровые роли.',
    },
    {
        title: 'Каталог предметов',
        description: 'Стоимость, бонусы и компоненты сборки.',
    },
    {
        title: 'Статистика',
        description: 'Винрейты и популярность героев.',
    },
    {
        title: 'Анализатор пиков',
        description: 'Контрпики, синергия и оценка составов.',
    },
]

export default function About() {
    return (
        <Section
            title="О проекте"
            description="Dota Draft Analyzer v1.0.0"
        >
            <div className="space-y-8">
                <Card title="Цель проекта">
                    <Icon
                        name="swords"
                        size={48}
                        className="text-dota-red"
                    />

                    <Text variant="muted">
                        Dota Draft Analyzer —
                        учебное аналитическое приложение,
                        предназначенное для изучения
                        игровых данных Dota 2
                        и сравнения составов команд.
                    </Text>
                </Card>

                <Title level={2}>
                    Возможности приложения
                </Title>

                <div className="grid gap-5 md:grid-cols-2">
                    {features.map(feature => (
                        <Card
                            key={feature.title}
                            title={feature.title}
                            description={feature.description}
                        />
                    ))}
                </div>

                <Title level={2}>
                    Используемые технологии
                </Title>

                <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                    {technologies.map(technology => (
                        <div
                            key={technology}
                            className="
                                rounded-lg border
                                border-dota-border
                                bg-dota-panel p-5
                                text-center font-semibold
                                text-dota-gold
                            "
                        >
                            {technology}
                        </div>
                    ))}
                </div>

                <Card title="Архитектура">
                    <Text variant="muted">
                        Приложение использует компонентную
                        архитектуру React, типизированные
                        модели TypeScript и отдельные сервисы
                        для обработки данных и выполнения
                        аналитических вычислений.
                    </Text>
                </Card>

                <Card title="Источники данных">
                    <div className="flex flex-col gap-3">
                        <Link
                            href="https://www.opendota.com/"
                            external
                        >
                            OpenDota
                        </Link>

                        <Link
                            href="https://github.com/odota/dotaconstants"
                            external
                        >
                            DotaConstants
                        </Link>

                        <Link
                            href="https://www.dota2.com/"
                            external
                        >
                            Официальный сайт Dota 2
                        </Link>
                    </div>
                </Card>

                <Card title="Ограничения">
                    <Icon
                        name="alert"
                        size={32}
                        className="text-dota-gold"
                    />

                    <Text variant="muted">
                        Анализатор использует эвристический
                        алгоритм, основанный на статистике
                        публичных матчей. Его результаты
                        не гарантируют победу и не являются
                        официальными прогнозами Valve.
                    </Text>
                </Card>
            </div>
        </Section>
    )
}