import { useParams } from 'react-router'

import Section from '../../components/Section/Section'
import Title from '../../components/Title/Title'
import Text from '../../components/Text/Text'
import Image from '../../components/Image/Image'
import Card from '../../components/Card/Card'
import Link from '../../components/Link/Link'
import ItemCard from '../../components/ItemCard/ItemCard'

import type { Item } from '../../models/Item'

import { DotaApiService } from '../../services/DotaApiService'

import {
    formatText,
    formatValue,
    formatAttribute,
} from '../../utils/formatData'

export default function ItemDetails() {
    const { id } = useParams()

    const item = DotaApiService.getItemById(
        id ?? '',
    )

    if (!item) {
        return (
            <Section title="Предмет не найден">
                <Link href="/items">
                    Вернуться к каталогу
                </Link>
            </Section>
        )
    }

    const components = item.components
        .filter(key => key !== item.id)
        .map(key => DotaApiService.getItemById(key))
        .filter(
            (value): value is Item =>
                value !== undefined,
        )

    return (
        <Section>
            <Link href="/items">
                ← Все предметы
            </Link>

            <div
                className="
                    mt-6 grid gap-8
                    lg:grid-cols-[320px_1fr]
                "
            >
                <div className="space-y-5">
                    <Card title={item.name}>
                        {item.image && (
                            <Image
                                src={item.image}
                                alt={item.name}
                                className="mx-auto w-full object-contain"
                            />
                        )}

                        <Title
                            level={2}
                            className="text-dota-gold"
                        >
                            {item.getCost() === null
                                ? 'Цена не указана'
                                : `${item.getCost()} Gold`}
                        </Title>

                        <Text variant="muted">
                            Категория: {item.getCategory()}
                        </Text>

                        {item.tier !== undefined && (
                            <Text>
                                Уровень: {item.tier}
                            </Text>
                        )}
                    </Card>

                    <Card title="Характеристики">
                        <Text>
                            Мана: {formatValue(item.manaCost)}
                        </Text>

                        <Text>
                            Перезарядка: {formatValue(item.cooldown)}
                        </Text>

                        {item.attributes.map((attribute, index) => (
                            <Text
                                key={`${attribute.key}-${index}`}
                                variant="success"
                            >
                                {formatAttribute(attribute)}
                            </Text>
                        ))}
                    </Card>
                </div>

                <div className="space-y-6">
                    {item.abilities.length === 0 && (
                        <Card title="Описание">
                            <Text className="whitespace-pre-line">
                                {formatText(item.getDescription())}
                            </Text>
                        </Card>
                    )}

                    {item.abilities.map((ability, index) => (
                        <Card
                            key={index}
                            title={ability.title || 'Способность'}
                        >
                            <Text variant="gold">
                                {ability.type}
                            </Text>

                            <Text className="whitespace-pre-line">
                                {formatText(ability.description)}
                            </Text>
                        </Card>
                    ))}

                    {item.hints.length > 0 && (
                        <Card title="Дополнительная информация">
                            {item.hints.map((hint, index) => (
                                <Text
                                    key={index}
                                    className="whitespace-pre-line"
                                >
                                    {formatText(hint)}
                                </Text>
                            ))}
                        </Card>
                    )}

                    {item.notes && (
                        <Card title="Примечания">
                            <Text
                                variant="muted"
                                className="whitespace-pre-line"
                            >
                                {formatText(item.notes)}
                            </Text>
                        </Card>
                    )}

                    {item.lore && (
                        <Card title="История предмета">
                            <Text
                                variant="muted"
                                className="italic"
                            >
                                {formatText(item.lore)}
                            </Text>
                        </Card>
                    )}

                    {components.length > 0 && (
                        <>
                            <Title level={2}>
                                Компоненты сборки
                            </Title>

                            <div
                                className="
                                    grid grid-cols-2 gap-4
                                    md:grid-cols-3
                                "
                            >
                                {components.map((component, index) => (
                                    <ItemCard
                                        key={`${component.id}-${index}`}
                                        item={component}
                                    />
                                ))}
                            </div>
                        </>
                    )}
                </div>
            </div>
        </Section>
    )
}