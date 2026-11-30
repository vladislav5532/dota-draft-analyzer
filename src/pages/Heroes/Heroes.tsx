import Section from '../../components/Section/Section'
import Button from '../../components/Button/Button'
import HeroCard from '../../components/HeroCard/HeroCard'
import Icon from '../../components/Icon/Icon'
import Text from '../../components/Text/Text'

import { useHeroes } from '../../hooks/useHeroes'
import type { HeroFilter } from '../../hooks/useHeroes'

const filters: {
    label: string
    value: HeroFilter
}[] = [
    { label: 'Все герои', value: 'any' },
    { label: 'Сила', value: 'str' },
    { label: 'Ловкость', value: 'agi' },
    { label: 'Интеллект', value: 'int' },
    { label: 'Универсальные', value: 'all' },
]

export default function Heroes() {
    const {
        heroes,
        filteredHeroes,
        search,
        setSearch,
        attribute,
        setAttribute,
        role,
        setRole,
        roles,
    } = useHeroes()

    return (
        <Section
            title="Герои Dota 2"
            description="
                Изучайте характеристики, способности
                и игровые роли каждого героя.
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
                            aria-label="Поиск героя"
                            placeholder="Поиск героя..."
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
                        value={role}
                        aria-label="Игровая роль"
                        onChange={event =>
                            setRole(event.target.value)
                        }
                        className="
                            rounded-lg border
                            border-dota-border
                            bg-dota-bg px-4 py-3
                        "
                    >
                        <option value="any">
                            Все роли
                        </option>

                        {roles.map(value => (
                            <option key={value} value={value}>
                                {value}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="flex flex-wrap gap-2">
                    {filters.map(filter => (
                        <Button
                            key={filter.value}
                            variant={
                                attribute === filter.value
                                    ? 'primary'
                                    : 'outline'
                            }
                            onClick={() =>
                                setAttribute(filter.value)
                            }
                        >
                            {filter.label}
                        </Button>
                    ))}
                </div>

                <Text variant="muted">
                    Найдено героев: {filteredHeroes.length}
                    {' из '}
                    {heroes.length}
                </Text>
            </div>

            {filteredHeroes.length === 0 ? (
                <div className="py-20 text-center">
                    <Text variant="muted">
                        Герои не найдены.
                    </Text>

                    <Button
                        className="mt-4"
                        onClick={() => {
                            setSearch('')
                            setAttribute('any')
                            setRole('any')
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
                        lg:grid-cols-5
                        xl:grid-cols-6
                    "
                >
                    {filteredHeroes.map(hero => (
                        <HeroCard
                            key={hero.id}
                            hero={hero}
                        />
                    ))}
                </div>
            )}
        </Section>
    )
}