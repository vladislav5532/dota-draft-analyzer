import { useMemo, useState } from 'react'

import Section from '../../components/Section/Section'
import Button from '../../components/Button/Button'
import Image from '../../components/Image/Image'
import Text from '../../components/Text/Text'
import Link from '../../components/Link/Link'
import Icon from '../../components/Icon/Icon'

import { useStatistics } from '../../hooks/useStatistics'

import {
    StatisticsService,
} from '../../services/StatisticsService'

import type {
    RankFilter,
} from '../../services/StatisticsService'

import {
    formatWinRate,
} from '../../utils/calculateWinRate'

type SortType = 'winrate' | 'games' | 'name'

const ranks: {
    label: string
    value: RankFilter
}[] = [
    { label: 'Все рейтинги', value: 'all' },
    { label: 'Herald', value: '1' },
    { label: 'Guardian', value: '2' },
    { label: 'Crusader', value: '3' },
    { label: 'Archon', value: '4' },
    { label: 'Legend', value: '5' },
    { label: 'Ancient', value: '6' },
    { label: 'Divine', value: '7' },
    { label: 'Immortal', value: '8' },
    { label: 'Professional', value: 'pro' },
]

export default function Statistics() {
    const {
        data,
        loading,
        error,
        reload,
    } = useStatistics()

    const [rank, setRank] =
        useState<RankFilter>('all')

    const [sort, setSort] =
        useState<SortType>('winrate')

    const [search, setSearch] = useState('')

    const statistics = useMemo(() => {
        const rows =
            StatisticsService.transformHeroStats(
                data,
                rank,
            ).filter(hero =>
                hero.heroName
                    .toLowerCase()
                    .includes(search.toLowerCase()),
            )

        return rows.sort((a, b) => {
            if (sort === 'games') {
                return b.games - a.games
            }

            if (sort === 'name') {
                return a.heroName.localeCompare(b.heroName)
            }

            return (b.winRate ?? -1)
                - (a.winRate ?? -1)
        })
    }, [data, rank, sort, search])

    return (
        <Section
            title="Статистика Dota 2"
            description="
                Винрейты и популярность героев
                на основе данных OpenDota.
            "
        >
            <div
                className="
                    mb-8 grid gap-4 rounded-xl
                    border border-dota-border
                    bg-dota-panel p-5
                    md:grid-cols-3
                "
            >
                <input
                    type="search"
                    value={search}
                    onChange={event =>
                        setSearch(event.target.value)
                    }
                    aria-label="Поиск героя"
                    placeholder="Поиск героя..."
                    className="
                        rounded-lg border
                        border-dota-border
                        bg-dota-bg p-3
                    "
                />

                <select
                    value={rank}
                    aria-label="Рейтинг игроков"
                    onChange={event =>
                        setRank(event.target.value as RankFilter)
                    }
                    className="
                        rounded-lg border
                        border-dota-border
                        bg-dota-bg p-3
                    "
                >
                    {ranks.map(value => (
                        <option
                            key={value.value}
                            value={value.value}
                        >
                            {value.label}
                        </option>
                    ))}
                </select>

                <select
                    value={sort}
                    aria-label="Сортировка статистики"
                    onChange={event =>
                        setSort(event.target.value as SortType)
                    }
                    className="
                        rounded-lg border
                        border-dota-border
                        bg-dota-bg p-3
                    "
                >
                    <option value="winrate">
                        По винрейту
                    </option>

                    <option value="games">
                        По количеству матчей
                    </option>

                    <option value="name">
                        По имени
                    </option>
                </select>
            </div>

            {loading && (
                <div className="py-20 text-center">
                    <div
                        className="
                            mx-auto mb-5 h-12 w-12
                            animate-spin rounded-full
                            border-4 border-dota-border
                            border-t-dota-red
                        "
                    />

                    <Text variant="muted">
                        Загрузка статистики...
                    </Text>
                </div>
            )}

            {!loading && error && (
                <div
                    className="
                        rounded-xl border
                        border-dire/30
                        bg-dota-panel p-8
                        text-center
                    "
                >
                    <Icon
                        name="alert"
                        size={48}
                        className="mx-auto mb-4 text-dire"
                    />

                    <Text variant="danger">
                        {error}
                    </Text>

                    <Button
                        className="mt-5"
                        onClick={reload}
                    >
                        Повторить запрос
                    </Button>
                </div>
            )}

            {!loading && !error && (
                <>
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                        <Text variant="muted">
                            Источник: OpenDota API
                        </Text>

                        <Button
                            variant="outline"
                            onClick={reload}
                        >
                            Обновить статистику
                        </Button>
                    </div>

                    <div
                        className="
                            overflow-x-auto rounded-xl
                            border border-dota-border
                            bg-dota-panel
                        "
                    >
                        <table className="w-full min-w-[650px] text-left">
                            <thead className="bg-dota-bg text-dota-muted">
                                <tr>
                                    <th className="p-4">#</th>
                                    <th className="p-4">Герой</th>
                                    <th className="p-4">Матчи</th>
                                    <th className="p-4">Победы</th>
                                    <th className="p-4">Винрейт</th>
                                </tr>
                            </thead>

                            <tbody>
                                {statistics.map((hero, index) => (
                                    <tr
                                        key={hero.heroId}
                                        className="
                                            border-t
                                            border-dota-border
                                            hover:bg-white/5
                                        "
                                    >
                                        <td className="p-4 text-dota-muted">
                                            {index + 1}
                                        </td>

                                        <td className="p-4">
                                            <Link
                                                href={`/heroes/${hero.heroId}`}
                                                className="flex items-center gap-3"
                                            >
                                                {hero.image && (
                                                    <Image
                                                        src={hero.image}
                                                        alt={hero.heroName}
                                                        className="h-9 w-9 rounded"
                                                    />
                                                )}

                                                {hero.heroName}
                                            </Link>
                                        </td>

                                        <td className="p-4">
                                            {hero.games.toLocaleString()}
                                        </td>

                                        <td className="p-4">
                                            {hero.wins.toLocaleString()}
                                        </td>

                                        <td className="p-4">
                                            <span
                                                className={
                                                    hero.winRate === null
                                                        ? 'text-dota-muted'
                                                        : hero.winRate >= 50
                                                            ? 'font-bold text-radiant'
                                                            : 'font-bold text-dire'
                                                }
                                            >
                                                {formatWinRate(hero.winRate)}
                                            </span>

                                            {hero.winRate !== null && (
                                                <div
                                                    className="
                                                        mt-2 h-1.5
                                                        w-28 overflow-hidden
                                                        rounded-full
                                                        bg-dota-border
                                                    "
                                                >
                                                    <div
                                                        className={
                                                            hero.winRate >= 50
                                                                ? 'h-full bg-radiant'
                                                                : 'h-full bg-dire'
                                                        }
                                                        style={{
                                                            width: `${hero.winRate}%`,
                                                        }}
                                                    />
                                                </div>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {statistics.length === 0 && (
                        <Text
                            variant="muted"
                            className="py-8 text-center"
                        >
                            Герои не найдены.
                        </Text>
                    )}

                    <Text
                        variant="muted"
                        className="mt-5 text-sm"
                    >
                        Винрейт рассчитывается по доступным
                        данным выбранной рейтинговой категории.
                        Режим «Все рейтинги» объединяет
                        восемь рейтинговых категорий.
                    </Text>
                </>
            )}
        </Section>
    )
}