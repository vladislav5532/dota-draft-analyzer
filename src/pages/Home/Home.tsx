import { useNavigate } from 'react-router'

import Button from '../../components/Button/Button'
import Title from '../../components/Title/Title'
import Text from '../../components/Text/Text'
import Section from '../../components/Section/Section'
import Card from '../../components/Card/Card'
import Icon from '../../components/Icon/Icon'

import type {
    IconName,
} from '../../components/Icon/Icon'

import styles from './Home.module.scss'

interface Feature {
    title: string
    description: string
    icon: IconName
    href: string
}

const features: Feature[] = [
    {
        title: 'Герои',
        description:
            'Все герои Dota 2, их способности, атрибуты и игровые роли.',
        icon: 'users',
        href: '/heroes',
    },
    {
        title: 'Предметы',
        description:
            'Каталог предметов, их стоимость, характеристики и способности.',
        icon: 'items',
        href: '/items',
    },
    {
        title: 'Анализ пиков',
        description:
            'Анализируйте составы команд, контрпики и синергию героев.',
        icon: 'swords',
        href: '/draft',
    },
    {
        title: 'Статистика',
        description:
            'Изучайте винрейты, популярность и эффективность героев.',
        icon: 'statistics',
        href: '/statistics',
    },
]

export default function Home() {
    const navigate = useNavigate()

    return (
        <>
            <section className={styles.hero}>
                <div
                    className="
                        mx-auto grid max-w-7xl
                        items-center gap-12
                        px-6 py-20
                        lg:grid-cols-2 lg:py-32
                    "
                >
                    <div className="space-y-7">
                        <span
                            className="
                                inline-flex items-center
                                gap-2 rounded-full
                                border border-dota-red/40
                                bg-dota-red/10
                                px-4 py-2 text-sm
                                text-dota-gold
                            "
                        >
                            <Icon
                                name="statistics"
                                size={17}
                            />

                            DOTA 2 ANALYTICS
                        </span>

                        <Title
                            level={1}
                            className="leading-tight"
                        >
                            Победа начинается

                            <br />

                            <span className={styles.gradient}>
                                с правильного пика
                            </span>
                        </Title>

                        <Text
                            variant="muted"
                            className="max-w-xl text-lg"
                        >
                            Изучайте героев и предметы,
                            находите контрпики,
                            анализируйте составы команд
                            и принимайте более
                            обоснованные решения.
                        </Text>

                        <div
                            className="
                                flex flex-wrap gap-4
                                max-sm:justify-center
                            "
                        >
                            <Button
                                onClick={() => navigate('/draft')}
                            >
                                <Icon name="swords" />

                                Анализировать пик
                            </Button>

                            <Button
                                variant="outline"
                                onClick={() => navigate('/heroes')}
                            >
                                Все герои

                                <Icon name="arrow" />
                            </Button>
                        </div>
                    </div>

                    <div
                        className={`
                            hidden justify-center
                            lg:flex
                            ${styles.emblem}
                        `}
                    >
                        <div
                            className="
                                flex h-80 w-80
                                items-center justify-center
                                rounded-full
                                border border-dota-red/30
                                bg-dota-red/5
                                shadow-[0_0_100px_#c23c3220]
                            "
                        >
                            <Icon
                                name="swords"
                                size={180}
                                className="text-dota-red"
                            />
                        </div>
                    </div>
                </div>
            </section>

            <Section
                title="Инструменты аналитики"
                description="
                    Всё необходимое для изучения Dota 2
                    и анализа игровых составов.
                "
                className="py-16"
            >
                <div
                    className="
                        grid grid-cols-1 gap-6
                        sm:grid-cols-2
                        lg:grid-cols-4
                    "
                >
                    {features.map(feature => (
                        <Card
                            key={feature.href}
                            title={feature.title}
                            description={feature.description}
                            className={styles.featureCard}
                        >
                            <div
                                className="
                                    flex h-14 w-14
                                    items-center justify-center
                                    rounded-xl
                                    bg-dota-red/10
                                    text-dota-red
                                "
                            >
                                <Icon
                                    name={feature.icon}
                                    size={30}
                                />
                            </div>

                            <Button
                                variant="outline"
                                className="mt-3 w-full"
                                onClick={() => {
                                    navigate(feature.href)
                                }}
                            >
                                Подробнее

                                <Icon
                                    name="arrow"
                                    size={16}
                                />
                            </Button>
                        </Card>
                    ))}
                </div>
            </Section>
        </>
    )
}