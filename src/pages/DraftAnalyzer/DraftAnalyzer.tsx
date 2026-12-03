import { useMemo, useState } from 'react'

import Section from '../../components/Section/Section'
import Title from '../../components/Title/Title'
import Text from '../../components/Text/Text'
import Button from '../../components/Button/Button'
import Icon from '../../components/Icon/Icon'
import Image from '../../components/Image/Image'
import DraftSlot from '../../components/DraftSlot/DraftSlot'
import WinChance from '../../components/WinChance/WinChance'

import { useDraft } from '../../hooks/useDraft'

import {
    useDraftStatistics,
} from '../../hooks/useDraftStatistics'

import {
    DotaApiService,
} from '../../services/DotaApiService'

import {
    DraftAnalyzerService,
} from '../../services/DraftAnalyzerService'

import type {
    TeamSide,
    SynergyStatistics,
} from '../../types/statistics.types'

import type {
    HeroAttribute,
} from '../../types/api.types'

import type { Hero } from '../../models/Hero'

import {
    formatWinRate,
} from '../../utils/calculateWinRate'

import styles from './DraftAnalyzer.module.scss'

interface SelectedSlot {
    side: TeamSide
    index: number
}

type AttributeFilter = HeroAttribute | 'any'

const attributes: {
    label: string
    value: AttributeFilter
}[] = [
    { label: 'Все', value: 'any' },
    { label: 'Сила', value: 'str' },
    { label: 'Ловкость', value: 'agi' },
    { label: 'Интеллект', value: 'int' },
    { label: 'Универсальные', value: 'all' },
]

const sides: TeamSide[] = [
    'radiant',
    'dire',
]

function formatAdvantage(value: number): string {
    return `${value > 0 ? '+' : ''}${value.toFixed(2)} п.п.`
}

function getColor(value: number): string {
    if (value === 0) {
        return styles.unknown
    }

    return value > 0
        ? styles.positive
        : styles.negative
}

interface SynergyTableProps {
    title: string
    rows: SynergyStatistics[]
    getName: (id: number) => string
}

function SynergyTable({
    title,
    rows,
    getName,
}: SynergyTableProps) {
    return (
        <div className={`${styles.panel} min-w-0`}>
            <Title
                level={3}
                className="mb-5"
            >
                {title}
            </Title>

            {rows.length === 0 ? (
                <Text variant="muted">
                    Выберите минимум двух союзников.
                </Text>
            ) : (
                <div className="overflow-x-auto">
                    <table className={`${styles.table} min-w-[420px] text-sm`}>
                        <thead>
                            <tr>
                                <th>Герои</th>
                                <th>Матчи</th>
                                <th>Победы</th>
                                <th>Винрейт</th>
                            </tr>
                        </thead>

                        <tbody>
                            {rows.map(pair => {
                                const reliable =
                                    pair.games
                                    >= DraftAnalyzerService.MIN_PAIR_GAMES

                                return (
                                    <tr
                                        key={`${pair.firstHeroId}-${pair.secondHeroId}`}
                                    >
                                        <td>
                                            {getName(pair.firstHeroId)}
                                            {' + '}
                                            {getName(pair.secondHeroId)}
                                        </td>

                                        <td>{pair.games}</td>

                                        <td>{pair.wins}</td>

                                        <td>
                                            <span
                                                className={
                                                    reliable
                                                    && pair.winRate !== null
                                                        ? getColor(pair.winRate - 50)
                                                        : styles.unknown
                                                }
                                            >
                                                {formatWinRate(pair.winRate)}
                                            </span>

                                            {!reliable && pair.games > 0 && (
                                                <div className="mt-1 text-xs text-dota-muted">
                                                    Малая выборка
                                                </div>
                                            )}
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    )
}

export default function DraftAnalyzer() {
    const {
        draft,
        selectHero,
        removeHero,
        reset,
    } = useDraft()

    const {
        sample,
        loading,
        error,
        storageStatus,
        loadMore,
        cancel,
        clearSample,
    } = useDraftStatistics()

    const [heroes] = useState(
        () => DotaApiService.getHeroes(),
    )

    const [activeSlot, setActiveSlot] =
        useState<SelectedSlot | null>(null)

    const [search, setSearch] =
        useState('')

    const [attribute, setAttribute] =
        useState<AttributeFilter>('any')

    const [recommendationSide, setRecommendationSide] =
        useState<TeamSide>('radiant')

    const analyzer = useMemo(
        () => new DraftAnalyzerService(sample.matches),
        [sample.matches],
    )

    const result = useMemo(
        () => analyzer.analyze(draft),
        [analyzer, draft],
    )

    const heroNames = useMemo(
        () => new Map(
            heroes.map(hero => [
                hero.id,
                hero.name,
            ]),
        ),
        [heroes],
    )

    const recommendations = useMemo(
        () => analyzer.recommend(
            draft,
            recommendationSide,
            heroes,
        ),
        [
            analyzer,
            draft,
            recommendationSide,
            heroes,
        ],
    )

    const availableHeroes = useMemo(() => {
        return heroes.filter(hero => {
            return !draft.isHeroSelected(hero.id)
                && hero.matchesSearch(search)
                && (
                    attribute === 'any'
                    || hero.attribute === attribute
                )
        })
    }, [heroes, draft, search, attribute])

    const radiant = draft.radiant.getHeroes()
    const dire = draft.dire.getHeroes()

    const selectedCount =
        draft.getSelectedIds().length

    function getName(id: number): string {
        return heroNames.get(id) ?? `Hero ${id}`
    }

    function openSlot(
        side: TeamSide,
        index: number,
    ) {
        setActiveSlot({ side, index })
        setRecommendationSide(side)
        setSearch('')
        setAttribute('any')
    }

    function chooseHero(hero: Hero) {
        if (!activeSlot) {
            return
        }

        selectHero(
            activeSlot.side,
            activeSlot.index,
            hero,
        )

        setActiveSlot(null)
    }

    function addRecommendedHero(hero: Hero) {
        const slots =
            draft[recommendationSide].getSlots()

        const index = slots.findIndex(
            value => value === null,
        )

        if (index !== -1) {
            selectHero(
                recommendationSide,
                index,
                hero,
            )

            setActiveSlot(null)
        }
    }

    function resetDraft() {
        reset()
        setActiveSlot(null)
        setSearch('')
        setAttribute('any')
    }

    return (
        <Section
            title="Анализатор пиков"
            description="
                Выбирайте героев, сравнивайте составы
                и анализируйте статистику противостояний.
            "
        >
            <div className="space-y-8">

                {/* Управление статистикой */}

                <div className={styles.panel}>
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <Title level={3}>
                                База матчей
                            </Title>

                            <Text
                                variant="muted"
                                className="mt-2"
                            >
                                Источник: OpenDota API
                            </Text>

                            <p className="mt-3 text-3xl font-bold text-dota-gold">
                                {sample.matches.length.toLocaleString('ru-RU')}
                                {' '}матчей
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            <Button
                                onClick={() => {
                                    void loadMore()
                                }}
                                disabled={
                                    loading
                                    || sample.exhausted
                                }
                            >
                                <Icon name="statistics" />

                                {loading
                                    ? 'Загрузка...'
                                    : sample.matches.length === 0
                                        ? 'Загрузить статистику'
                                        : 'Загрузить ещё'}
                            </Button>

                            {loading ? (
                                <Button
                                    variant="outline"
                                    onClick={cancel}
                                >
                                    Остановить
                                </Button>
                            ) : (
                                <Button
                                    variant="ghost"
                                    onClick={clearSample}
                                    disabled={sample.matches.length === 0}
                                >
                                    Очистить статистику
                                </Button>
                            )}
                        </div>
                    </div>

                    {loading && (
                        <div className="mt-5 flex items-center gap-3">
                            <div className="h-5 w-5 animate-spin rounded-full border-2 border-dota-border border-t-dota-red" />

                            <Text variant="muted">
                                Получение матчей...
                            </Text>
                        </div>
                    )}

                    {error && (
                        <Text
                            variant="danger"
                            className="mt-4"
                        >
                            {error}. Уже загруженные
                            матчи сохранены.
                        </Text>
                    )}

                    {sample.exhausted && (
                        <Text
                            variant="muted"
                            className="mt-4"
                        >
                            Получение более старых матчей
                            завершено.
                        </Text>
                    )}

                    <Text
                        variant="muted"
                        className="mt-4 text-sm"
                    >
                        Для надёжности загружайте несколько
                        тысяч матчей. Статистика пары
                        используется в расчётах начиная
                        с 10 совместных или встречных игр.
                    </Text>
                </div>
{storageStatus === 'saved' && (
    <Text
        variant="success"
        className="mt-3 text-sm"
    >
        Статистика сохранена в браузере.
    </Text>
)}

{storageStatus === 'limited' && (
    <Text
        variant="gold"
        className="mt-3 text-sm"
    >
        После перезагрузки будут восстановлены
        последние 10 000 сохранённых матчей.
    </Text>
)}

{storageStatus === 'unavailable' && (
    <Text
        variant="danger"
        className="mt-3 text-sm"
    >
        Не удалось сохранить статистику.
        Возможно, хранилище браузера заполнено
        или недоступно.
    </Text>
)}
                {/* Составы команд */}

                <div className="flex flex-wrap items-center justify-between gap-3">
                    <Title level={2}>
                        Составы команд
                    </Title>

                    <div className="flex items-center gap-4">
                        <Text variant="gold">
                            {selectedCount} / 10
                        </Text>

                        <Button
                            variant="outline"
                            onClick={resetDraft}
                            disabled={selectedCount === 0}
                        >
                            <Icon name="trash" />

                            Сбросить
                        </Button>
                    </div>
                </div>

                <div className="grid gap-6 xl:grid-cols-2">
                    {sides.map(side => {
                        const team = draft[side]

                        return (
                            <div
                                key={side}
                                className={`
                                    ${styles.panel}
                                    ${styles[side]}
                                    min-w-0
                                `}
                            >
                                <div className="mb-5 flex items-center justify-between">
                                    <Title
                                        level={2}
                                        className={
                                            side === 'radiant'
                                                ? 'text-radiant'
                                                : 'text-dire'
                                        }
                                    >
                                        {side === 'radiant'
                                            ? 'RADIANT'
                                            : 'DIRE'}
                                    </Title>

                                    <Text variant="muted">
                                        {team.getCount()} / 5
                                    </Text>
                                </div>

                                <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                                    {team.getSlots().map((hero, index) => (
                                        <DraftSlot
                                            key={index}
                                            hero={hero}
                                            side={side}
                                            index={index}
                                            active={
                                                activeSlot?.side === side
                                                && activeSlot.index === index
                                            }
                                            onSelect={() =>
                                                openSlot(side, index)
                                            }
                                            onRemove={() =>
                                                removeHero(side, index)
                                            }
                                        />
                                    ))}
                                </div>
                            </div>
                        )
                    })}
                </div>

                {/* Панель выбора героя */}

                {activeSlot && (
                    <div className={styles.panel}>
                        <div className="mb-5 flex items-center justify-between gap-4">
                            <div>
                                <Title level={3}>
                                    Выберите героя
                                </Title>

                                <Text
                                    variant={
                                        activeSlot.side === 'radiant'
                                            ? 'success'
                                            : 'danger'
                                    }
                                >
                                    {activeSlot.side.toUpperCase()}
                                    {' — слот '}
                                    {activeSlot.index + 1}
                                </Text>
                            </div>

                            <Button
                                variant="ghost"
                                onClick={() =>
                                    setActiveSlot(null)
                                }
                            >
                                <Icon name="close" />

                                Закрыть
                            </Button>
                        </div>

                        <input
                            type="search"
                            value={search}
                            onChange={event =>
                                setSearch(event.target.value)
                            }
                            aria-label="Поиск героя для пика"
                            placeholder="Поиск героя..."
                            className="
                                mb-4 w-full rounded-lg
                                border border-dota-border
                                bg-dota-bg p-3 outline-none
                                focus:border-dota-gold
                            "
                        />

                        <div className="mb-5 flex flex-wrap gap-2">
                            {attributes.map(value => (
                                <Button
                                    key={value.value}
                                    variant={
                                        attribute === value.value
                                            ? 'primary'
                                            : 'outline'
                                    }
                                    onClick={() =>
                                        setAttribute(value.value)
                                    }
                                >
                                    {value.label}
                                </Button>
                            ))}
                        </div>

                        <div
                            className={`
                                ${styles.heroGrid}
                                grid grid-cols-3 gap-2
                                sm:grid-cols-5
                                lg:grid-cols-8
                                xl:grid-cols-10
                            `}
                        >
                            {availableHeroes.map(hero => (
                                <button
                                    key={hero.id}
                                    type="button"
                                    title={hero.name}
                                    onClick={() =>
                                        chooseHero(hero)
                                    }
                                    className={styles.heroOption}
                                >
                                    {hero.image && (
                                        <Image
                                            src={hero.image}
                                            alt={hero.name}
                                        />
                                    )}

                                    <span className="block truncate p-2 text-center text-xs">
                                        {hero.name}
                                    </span>
                                </button>
                            ))}
                        </div>

                        {availableHeroes.length === 0 && (
                            <Text
                                variant="muted"
                                className="py-8 text-center"
                            >
                                Герои не найдены.
                            </Text>
                        )}
                    </div>
                )}

                {/* Шанс победы */}

                <WinChance
                    radiantChance={result.radiantChance}
                    direChance={result.direChance}
                />

                {result.warnings.length > 0 && (
                    <div className="rounded-lg border border-dota-gold/30 bg-dota-gold/5 p-5">
                        <div className="mb-3 flex items-center gap-2 text-dota-gold">
                            <Icon name="alert" />

                            <span className="font-bold">
                                Качество статистики
                            </span>
                        </div>

                        <ul className="space-y-2">
                            {result.warnings.map(warning => (
                                <li
                                    key={warning}
                                    className="text-sm text-dota-muted"
                                >
                                    • {warning}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {/* Матрица контрпиков */}

                <div className={styles.panel}>
                    <Title
                        level={3}
                        className="mb-3"
                    >
                        Матрица противостояний
                    </Title>

                    <Text
                        variant="muted"
                        className="mb-5 text-sm"
                    >
                        Строки — герои Radiant,
                        столбцы — герои Dire.
                        Положительное преимущество
                        означает пользу для Radiant.
                    </Text>

                    {radiant.length > 0 && dire.length > 0 ? (
                        <div className="overflow-x-auto">
                            <table className={`${styles.table} min-w-[650px] text-sm`}>
                                <thead>
                                    <tr>
                                        <th>
                                            <span className="text-radiant">
                                                Radiant
                                            </span>

                                            {' / '}

                                            <span className="text-dire">
                                                Dire
                                            </span>
                                        </th>

                                        {dire.map(enemy => (
                                            <th key={enemy.id}>
                                                {enemy.image && (
                                                    <Image
                                                        src={enemy.image}
                                                        alt={enemy.name}
                                                        className="mx-auto mb-2 w-20 rounded"
                                                    />
                                                )}

                                                {enemy.name}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>

                                <tbody>
                                    {radiant.map(hero => (
                                        <tr key={hero.id}>
                                            <th>
                                                {hero.image && (
                                                    <Image
                                                        src={hero.image}
                                                        alt={hero.name}
                                                        className="mx-auto mb-2 w-20 rounded"
                                                    />
                                                )}

                                                {hero.name}
                                            </th>

                                            {dire.map(enemy => {
                                                const matchup =
                                                    result.matchups.find(
                                                        value =>
                                                            value.heroId === hero.id
                                                            && value.enemyId === enemy.id,
                                                    )

                                                if (
                                                    !matchup
                                                    || matchup.winRate === null
                                                ) {
                                                    return (
                                                        <td key={enemy.id}>
                                                            <span className={styles.unknown}>
                                                                Нет данных
                                                            </span>
                                                        </td>
                                                    )
                                                }

                                                const reliable =
                                                    matchup.games
                                                    >= DraftAnalyzerService.MIN_PAIR_GAMES

                                                const advantage =
                                                    matchup.advantage

                                                return (
                                                    <td key={enemy.id}>
                                                        <div className="space-y-1">
                                                            <p className="font-bold">
                                                                {formatWinRate(matchup.winRate)}
                                                            </p>

                                                            {reliable && advantage !== null ? (
                                                                <p className={getColor(advantage)}>
                                                                    {formatAdvantage(advantage)}
                                                                </p>
                                                            ) : (
                                                                <p className="text-xs text-dota-muted">
                                                                    Мало данных
                                                                </p>
                                                            )}

                                                            <p className="text-xs text-dota-muted">
                                                                {matchup.games} игр
                                                            </p>
                                                        </div>
                                                    </td>
                                                )
                                            })}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <Text variant="muted">
                            Выберите героев обеих команд
                            для сравнения.
                        </Text>
                    )}
                </div>

                {/* Синергия союзников */}

                <Title level={2}>
                    Синергия союзных героев
                </Title>

                <div className="grid gap-6 xl:grid-cols-2">
                    <SynergyTable
                        title="Radiant — совместные игры"
                        rows={result.radiantSynergy}
                        getName={getName}
                    />

                    <SynergyTable
                        title="Dire — совместные игры"
                        rows={result.direSynergy}
                        getName={getName}
                    />
                </div>

                {/* Рекомендации */}

                <div className={styles.panel}>
                    <Title
                        level={3}
                        className="mb-4"
                    >
                        Рекомендуемые герои
                    </Title>

                    <div className="mb-5 flex flex-wrap gap-3">
                        {sides.map(side => (
                            <Button
                                key={side}
                                variant={
                                    recommendationSide === side
                                        ? 'primary'
                                        : 'outline'
                                }
                                onClick={() =>
                                    setRecommendationSide(side)
                                }
                            >
                                {side.toUpperCase()}
                            </Button>
                        ))}
                    </div>

                    <Text
                        variant="muted"
                        className="mb-5 text-sm"
                    >
                        Рекомендации учитывают базовый
                        винрейт, противостояния и синергию
                        с уже выбранными союзниками.
                        Баллы — сравнительная оценка,
                        а не вероятность победы.
                    </Text>

                    {recommendations.length > 0 ? (
                        <div className="space-y-3">
                            {recommendations.map(recommendation => (
                                <div
                                    key={recommendation.hero.id}
                                    className="
                                        flex flex-wrap
                                        items-center gap-4
                                        rounded-lg border
                                        border-dota-border
                                        bg-dota-bg p-3
                                    "
                                >
                                    {recommendation.hero.image && (
                                        <Image
                                            src={recommendation.hero.image}
                                            alt={recommendation.hero.name}
                                            className="w-24 rounded"
                                        />
                                    )}

                                    <div className="min-w-0 flex-1">
                                        <p className="font-bold">
                                            {recommendation.hero.name}
                                        </p>

                                        <Text
                                            variant="muted"
                                            className="text-xs"
                                        >
                                            Контрпики:
                                            {' '}
                                            {recommendation.counters}

                                            {' · Союзные пары: '}

                                            {recommendation.allies}
                                        </Text>
                                    </div>

                                    <span
                                        className={`
                                            text-lg font-bold
                                            ${getColor(recommendation.score)}
                                        `}
                                    >
                                        {recommendation.score > 0
                                            ? '+'
                                            : ''}
                                        {recommendation.score.toFixed(2)}
                                    </span>

                                    <Button
                                        variant="outline"
                                        onClick={() =>
                                            addRecommendedHero(
                                                recommendation.hero,
                                            )
                                        }
                                    >
                                        <Icon name="plus" />

                                        Выбрать
                                    </Button>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <Text variant="muted">
                            {draft[recommendationSide].isFull()
                                ? 'Команда уже заполнена.'
                                : 'Выберите несколько героев и загрузите достаточную статистику.'}
                        </Text>
                    )}
                </div>
            </div>
        </Section>
    )
}