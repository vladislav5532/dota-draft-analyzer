import { useLoaderData } from 'react-router'

import type { LoaderFunctionArgs } from 'react-router'
import type { Hero } from '../../models/Hero'
import Section from '../../components/Section/Section'
import Title from '../../components/Title/Title'
import Text from '../../components/Text/Text'
import Image from '../../components/Image/Image'
import Card from '../../components/Card/Card'
import Link from '../../components/Link/Link'
import Icon from '../../components/Icon/Icon'

import { DotaApiService } from '../../services/DotaApiService'

import {
    formatText,
    formatValue,
    formatAttribute,
} from '../../utils/formatData'

export async function loader({
    params,
}: LoaderFunctionArgs) {
    return DotaApiService.getHeroDetails(
        Number(params.id),
    )
}

export default function HeroDetails() {
    const hero = useLoaderData() as Hero | null

    if (!hero) {
        return (
            <Section title="Герой не найден">
                <Link href="/heroes">
                    Вернуться к списку героев
                </Link>
            </Section>
        )
    }

    const stats = hero.getStats()

    const characteristics = [
        {
            label: 'Сила',
            value: formatValue(stats.strength),
            gain: stats.strengthGain,
            color: 'text-red-400',
        },
        {
            label: 'Ловкость',
            value: formatValue(stats.agility),
            gain: stats.agilityGain,
            color: 'text-green-400',
        },
        {
            label: 'Интеллект',
            value: formatValue(stats.intelligence),
            gain: stats.intelligenceGain,
            color: 'text-blue-400',
        },
    ]

    const combatStats = [
        {
            label: 'Базовое здоровье',
            value: formatValue(stats.baseHealth),
        },
        {
            label: 'Базовая мана',
            value: formatValue(stats.baseMana),
        },
        {
            label: 'Базовая броня',
            value: formatValue(stats.baseArmor),
        },
        {
            label: 'Базовый урон',
            value: `${formatValue(stats.attackMin)} – ${formatValue(stats.attackMax)}`,
        },
        {
            label: 'Скорость передвижения',
            value: formatValue(stats.moveSpeed),
        },
        {
            label: 'Дальность атаки',
            value: formatValue(stats.attackRange),
        },
        {
            label: 'Базовое сопротивление магии',
            value: stats.magicResistance === undefined
                ? '—'
                : `${stats.magicResistance}%`,
        },
    ]

    return (
        <Section>
            <Link href="/heroes">
                ← Все герои
            </Link>

            <div
                className="
                    mt-6 grid gap-8
                    lg:grid-cols-[380px_1fr]
                "
            >
                <div className="space-y-5">
                    <div
                        className="
                            overflow-hidden rounded-xl
                            border border-dota-border
                            bg-dota-panel
                        "
                    >
                        {hero.image && (
                            <Image
                                src={hero.image}
                                alt={hero.name}
                                className="w-full"
                            />
                        )}

                        <div className="space-y-4 p-5">
                            <Title level={1}>
                                {hero.name}
                            </Title>

                            <Text variant="gold">
                                {hero.getAttributeName()}
                            </Text>

                            <Text variant="muted">
                                {hero.roles.join(' · ')}
                            </Text>
                        </div>
                    </div>

                    <Card title="Атрибуты">
                        {characteristics.map(stat => (
                            <div
                                key={stat.label}
                                className="
                                    flex items-center
                                    justify-between
                                    border-b
                                    border-dota-border
                                    py-3
                                "
                            >
                                <span className={stat.color}>
                                    {stat.label}
                                </span>

                                <span className="font-bold">
                                    {stat.value}

                                    {stat.gain !== undefined && (
                                        <span
                                            className="
                                                ml-2 text-sm
                                                text-dota-muted
                                            "
                                        >
                                            +{stat.gain}
                                        </span>
                                    )}
                                </span>
                            </div>
                        ))}
                    </Card>

                    <Card title="Характеристики">
                        {combatStats.map(stat => (
                            <div
                                key={stat.label}
                                className="
                                    flex justify-between
                                    gap-4 border-b
                                    border-dota-border
                                    py-2 text-sm
                                "
                            >
                                <span className="text-dota-muted">
                                    {stat.label}
                                </span>

                                <span className="font-semibold">
                                    {stat.value}
                                </span>
                            </div>
                        ))}
                    </Card>
                </div>

                <div className="space-y-8">
                    <Card title="История героя">
                        <Text
                            variant="muted"
                            className="whitespace-pre-line"
                        >
                            {formatText(hero.getDescription())}
                        </Text>
                    </Card>

                    <Title level={2}>
                        Способности
                    </Title>

                    {hero.abilities.length === 0 && (
                        <Text variant="muted">
                            Данные способностей отсутствуют.
                        </Text>
                    )}

                    {hero.abilities.map(ability => (
                        <article
                            key={ability.key}
                            className="
                                space-y-4 rounded-xl
                                border border-dota-border
                                bg-dota-panel p-5
                            "
                        >
                            <div className="flex items-start gap-4">
                                {ability.image && (
                                    <Image
                                        src={ability.image}
                                        alt={ability.name}
                                        className="
                                            h-20 w-20 shrink-0
                                            rounded-lg
                                        "
                                    />
                                )}

                                <div className="space-y-2">
                                    <Title level={3}>
                                        {ability.name}
                                    </Title>

                                    <Text variant="gold">
                                        {ability.behavior}
                                    </Text>

                                    <Text variant="muted">
                                        {ability.damageType}
                                    </Text>
                                </div>
                            </div>

                            <Text className="whitespace-pre-line">
                                {formatText(ability.getDescription())}
                            </Text>

                            <div className="space-y-1">
                                {ability.attributes.map((attribute, index) => (
                                    <Text
                                        key={`${attribute.key}-${index}`}
                                        variant="muted"
                                        className="text-sm"
                                    >
                                        {formatAttribute(attribute)}
                                    </Text>
                                ))}
                            </div>

                            <div className="flex flex-wrap gap-5 text-sm">
                                <span
                                    className="
                                        flex items-center
                                        gap-2 text-blue-400
                                    "
                                >
                                    <Icon name="energy" size={16} />
                                    Мана: {formatValue(ability.manaCost)}
                                </span>

                                <span className="text-dota-gold">
                                    Перезарядка:
                                    {' '}
                                    {formatValue(ability.cooldown)}
                                </span>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </Section>
    )
}