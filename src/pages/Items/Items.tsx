import Section from '../../components/Section/Section'
import ItemCard from '../../components/ItemCard/ItemCard'
import Button from '../../components/Button/Button'
import Icon from '../../components/Icon/Icon'
import Text from '../../components/Text/Text'

import { useItems } from '../../hooks/useItems'

import type {
    ItemFilter,
    ItemSort,
} from '../../hooks/useItems'

const filters: {
    label: string
    value: ItemFilter
}[] = [
    { label: 'Все предметы', value: 'any' },
    { label: 'Обычные', value: 'regular' },
    { label: 'Нейтральные', value: 'neutral' },
    { label: 'Рецепты', value: 'recipe' },
]

export default function Items() {
    const {
        items,
        filteredItems,
        search,
        setSearch,
        category,
        setCategory,
        sort,
        setSort,
    } = useItems()

    return (
        <Section
            title="Предметы Dota 2"
            description="
                Стоимость, характеристики,
                активные и пассивные способности
                игровых предметов.
            "
        >
            <div
                className="
                    mb-8 space-y-5 rounded-xl
                    border border-dota-border
                    bg-dota-panel p-5
                "
            >
                <div
                    className="
                        grid gap-4
                        md:grid-cols-[1fr_240px]
                    "
                >
                    <div className="relative">
                        <Icon
                            name="search"
                            className="
                                absolute left-4 top-3.5
                                text-dota-muted
                            "
                        />

                        <input
                            type="search"
                            value={search}
                            onChange={event =>
                                setSearch(event.target.value)
                            }
                            aria-label="Поиск предмета"
                            placeholder="Поиск предмета..."
                            className="
                                w-full rounded-lg
                                border border-dota-border
                                bg-dota-bg py-3 pl-12 pr-4
                                outline-none
                                focus:border-dota-red
                            "
                        />
                    </div>

                    <select
                        value={sort}
                        aria-label="Сортировка предметов"
                        onChange={event =>
                            setSort(event.target.value as ItemSort)
                        }
                        className="
                            rounded-lg border
                            border-dota-border
                            bg-dota-bg px-4 py-3
                        "
                    >
                        <option value="name">
                            По названию
                        </option>

                        <option value="price-asc">
                            Сначала дешёвые
                        </option>

                        <option value="price-desc">
                            Сначала дорогие
                        </option>
                    </select>
                </div>

                <div className="flex flex-wrap gap-2">
                    {filters.map(filter => (
                        <Button
                            key={filter.value}
                            variant={
                                category === filter.value
                                    ? 'primary'
                                    : 'outline'
                            }
                            onClick={() =>
                                setCategory(filter.value)
                            }
                        >
                            {filter.label}
                        </Button>
                    ))}
                </div>

                <Text variant="muted">
                    Найдено предметов:
                    {' '}
                    {filteredItems.length}
                    {' из '}
                    {items.length}
                </Text>
            </div>

            {filteredItems.length === 0 ? (
                <div className="py-20 text-center">
                    <Text variant="muted">
                        Предметы не найдены.
                    </Text>

                    <Button
                        className="mt-4"
                        onClick={() => {
                            setSearch('')
                            setCategory('any')
                            setSort('name')
                        }}
                    >
                        Сбросить фильтры
                    </Button>
                </div>
            ) : (
                <div
                    className="
                        grid grid-cols-2 gap-4
                        sm:grid-cols-3
                        md:grid-cols-4
                        lg:grid-cols-5
                        xl:grid-cols-6
                    "
                >
                    {filteredItems.map(item => (
                        <ItemCard
                            key={item.id}
                            item={item}
                        />
                    ))}
                </div>
            )}
        </Section>
    )
}