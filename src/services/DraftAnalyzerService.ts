import type { Draft } from '../models/Draft'
import type { Hero } from '../models/Hero'

import type {
    DraftResult,
    MatchupStatistics,
    SynergyStatistics,
    TeamSide,
    WinRateStatistics,
} from '../types/statistics.types'

import type {
    SampleMatch,
} from './DraftSampleService'

import {
    calculateWinRate,
} from '../utils/calculateWinRate'

interface Counter {
    games: number
    wins: number
}

export interface HeroRecommendation {
    hero: Hero
    score: number
    counters: number
    allies: number
}

export class DraftAnalyzerService {
    public static readonly MIN_PAIR_GAMES = 10
    public static readonly MIN_HERO_GAMES = 20

    private readonly heroStats =
        new Map<number, Counter>()

    private readonly matchupStats =
        new Map<string, Counter>()

    private readonly synergyStats =
        new Map<string, Counter>()

    private readonly matchCount: number

    constructor(matches: readonly SampleMatch[]) {
        this.matchCount = matches.length

        for (const match of matches) {
            this.processMatch(match)
        }
    }

    private increment<K>(
        collection: Map<K, Counter>,
        key: K,
        win: boolean,
    ): void {
        const current = collection.get(key) ?? {
            games: 0,
            wins: 0,
        }

        current.games += 1

        if (win) {
            current.wins += 1
        }

        collection.set(key, current)
    }

    private matchupKey(
        heroId: number,
        enemyId: number,
    ): string {
        return `${heroId}:${enemyId}`
    }

    private synergyKey(
        firstId: number,
        secondId: number,
    ): string {
        return [
            Math.min(firstId, secondId),
            Math.max(firstId, secondId),
        ].join(':')
    }

    private processTeam(
        heroes: number[],
        win: boolean,
    ): void {
        for (const hero of heroes) {
            this.increment(
                this.heroStats,
                hero,
                win,
            )
        }

        for (const [index, first] of heroes.entries()) {
            for (const second of heroes.slice(index + 1)) {
                this.increment(
                    this.synergyStats,
                    this.synergyKey(first, second),
                    win,
                )
            }
        }
    }

    private processMatch(
        match: SampleMatch,
    ): void {
        this.processTeam(
            match.radiant,
            match.radiantWin,
        )

        this.processTeam(
            match.dire,
            !match.radiantWin,
        )

        for (const radiant of match.radiant) {
            for (const dire of match.dire) {
                this.increment(
                    this.matchupStats,
                    this.matchupKey(radiant, dire),
                    match.radiantWin,
                )

                this.increment(
                    this.matchupStats,
                    this.matchupKey(dire, radiant),
                    !match.radiantWin,
                )
            }
        }
    }

    private toStatistics(
        counter?: Counter,
    ): WinRateStatistics {
        const games = counter?.games ?? 0
        const wins = counter?.wins ?? 0

        return {
            games,
            wins,
            winRate: calculateWinRate(wins, games),
        }
    }

    public getHeroStatistics(
        heroId: number,
    ): WinRateStatistics {
        return this.toStatistics(
            this.heroStats.get(heroId),
        )
    }

    public getMatchup(
        heroId: number,
        enemyId: number,
    ): MatchupStatistics {
        const stats = this.toStatistics(
            this.matchupStats.get(
                this.matchupKey(heroId, enemyId),
            ),
        )

        const hero = this.getHeroStatistics(heroId)
        const enemy = this.getHeroStatistics(enemyId)

        let advantage: number | null = null

        if (
            stats.winRate !== null
            && hero.winRate !== null
            && enemy.winRate !== null
            && hero.games >= DraftAnalyzerService.MIN_HERO_GAMES
            && enemy.games >= DraftAnalyzerService.MIN_HERO_GAMES
        ) {
            const expected =
                50 + (hero.winRate - enemy.winRate) / 2

            advantage = stats.winRate - expected
        }

        return {
            heroId,
            enemyId,
            advantage,
            ...stats,
        }
    }

    public getSynergy(
        firstHeroId: number,
        secondHeroId: number,
    ): SynergyStatistics {
        const stats = this.toStatistics(
            this.synergyStats.get(
                this.synergyKey(
                    firstHeroId,
                    secondHeroId,
                ),
            ),
        )

        return {
            firstHeroId,
            secondHeroId,
            ...stats,
        }
    }

    private getTeamSynergy(
        heroes: Hero[],
    ): SynergyStatistics[] {
        const result: SynergyStatistics[] = []

        for (const [index, first] of heroes.entries()) {
            for (const second of heroes.slice(index + 1)) {
                result.push(
                    this.getSynergy(
                        first.id,
                        second.id,
                    ),
                )
            }
        }

        return result
    }

    private average(
        values: number[],
    ): number {
        if (values.length === 0) {
            return 0
        }

        return values.reduce(
            (sum, value) => sum + value,
            0,
        ) / values.length
    }

    private shrink(
        value: number,
        games: number,
    ): number {
        return value * games / (games + 30)
    }

    private getCounterScore(
        matchup: MatchupStatistics,
    ): number | null {
        if (
            matchup.advantage === null
            || matchup.games < DraftAnalyzerService.MIN_PAIR_GAMES
        ) {
            return null
        }

        return this.shrink(
            matchup.advantage,
            matchup.games,
        )
    }

    private getSynergyScore(
        synergy: SynergyStatistics,
    ): number | null {
        const first = this.getHeroStatistics(
            synergy.firstHeroId,
        )

        const second = this.getHeroStatistics(
            synergy.secondHeroId,
        )

        if (
            synergy.winRate === null
            || first.winRate === null
            || second.winRate === null
            || first.games < DraftAnalyzerService.MIN_HERO_GAMES
            || second.games < DraftAnalyzerService.MIN_HERO_GAMES
            || synergy.games < DraftAnalyzerService.MIN_PAIR_GAMES
        ) {
            return null
        }

        const expected =
            (first.winRate + second.winRate) / 2

        return this.shrink(
            synergy.winRate - expected,
            synergy.games,
        )
    }

    private getBaseScore(
        heroes: Hero[],
    ): number {
        return this.average(
            heroes.map(hero => {
                const stats =
                    this.getHeroStatistics(hero.id)

                if (stats.winRate === null) {
                    return 0
                }

                return this.shrink(
                    stats.winRate - 50,
                    stats.games,
                )
            }),
        )
    }

    public analyze(draft: Draft): DraftResult {
        const radiant = draft.radiant.getHeroes()
        const dire = draft.dire.getHeroes()

        const matchups = radiant.flatMap(hero =>
            dire.map(enemy =>
                this.getMatchup(
                    hero.id,
                    enemy.id,
                ),
            ),
        )

        const radiantSynergy =
            this.getTeamSynergy(radiant)

        const direSynergy =
            this.getTeamSynergy(dire)

        const counterScores = matchups
            .map(value => this.getCounterScore(value))
            .filter(
                (value): value is number =>
                    value !== null,
            )

        const radiantScores = radiantSynergy
            .map(value => this.getSynergyScore(value))
            .filter(
                (value): value is number =>
                    value !== null,
            )

        const direScores = direSynergy
            .map(value => this.getSynergyScore(value))
            .filter(
                (value): value is number =>
                    value !== null,
            )

        const warnings: string[] = []

        if (!draft.isComplete()) {
            warnings.push(
                'Выберите всех десятерых героев.',
            )
        }

        if (this.matchCount < 500) {
            warnings.push(
                'Выборка слишком мала. Загрузите больше матчей.',
            )
        }

        const allHeroes = [
            ...radiant,
            ...dire,
        ]

        const hasWeakHeroStats = allHeroes.some(hero =>
            this.getHeroStatistics(hero.id).games
                < DraftAnalyzerService.MIN_HERO_GAMES,
        )

        if (hasWeakHeroStats) {
            warnings.push(
                'Для некоторых героев недостаточно матчей.',
            )
        }

        if (
            matchups.length > 0
            && counterScores.length < matchups.length
        ) {
            warnings.push(
                `Достаточная выборка контрпиков: `
                + `${counterScores.length} из ${matchups.length}.`,
            )
        }

        if (
            radiantSynergy.length > radiantScores.length
            || direSynergy.length > direScores.length
        ) {
            warnings.push(
                'Не для всех пар союзников достаточно статистики.',
            )
        }

        let radiantChance: number | null = null
        let direChance: number | null = null

        if (
            draft.isComplete()
            && this.matchCount >= 500
            && !hasWeakHeroStats
            && counterScores.length >= 10
        ) {
            const base =
                (
                    this.getBaseScore(radiant)
                    - this.getBaseScore(dire)
                ) / 2

            const counters =
                this.average(counterScores)

            const synergy =
                (
                    this.average(radiantScores)
                    - this.average(direScores)
                ) / 2

            const score =
                50
                + base
                + counters * 0.5
                + synergy * 0.3

            radiantChance = Math.max(
                0,
                Math.min(100, score),
            )

            direChance = 100 - radiantChance
        } else if (draft.isComplete()) {
            warnings.push(
                'Для оценки победы пока недостаточно статистики.',
            )
        }

        return {
            radiantChance,
            direChance,
            matchups,
            radiantSynergy,
            direSynergy,
            warnings,
        }
    }

    public recommend(
        draft: Draft,
        side: TeamSide,
        heroes: readonly Hero[],
        limit = 8,
    ): HeroRecommendation[] {
        const allies = draft[side].getHeroes()

        const enemies = draft[
            side === 'radiant'
                ? 'dire'
                : 'radiant'
        ].getHeroes()

        if (
            allies.length >= 5
            || allies.length + enemies.length === 0
        ) {
            return []
        }

        const results: HeroRecommendation[] = []

        for (const hero of heroes) {
            if (draft.isHeroSelected(hero.id)) {
                continue
            }

            const base =
                this.getHeroStatistics(hero.id)

            if (
                base.winRate === null
                || base.games < DraftAnalyzerService.MIN_HERO_GAMES
            ) {
                continue
            }

            const counterScores = enemies
                .map(enemy =>
                    this.getCounterScore(
                        this.getMatchup(
                            hero.id,
                            enemy.id,
                        ),
                    ),
                )
                .filter(
                    (value): value is number =>
                        value !== null,
                )

            const allyScores = allies
                .map(ally =>
                    this.getSynergyScore(
                        this.getSynergy(
                            hero.id,
                            ally.id,
                        ),
                    ),
                )
                .filter(
                    (value): value is number =>
                        value !== null,
                )

            if (
                enemies.length > 0
                && counterScores.length
                    < Math.ceil(enemies.length / 2)
            ) {
                continue
            }

            if (
                enemies.length === 0
                && allyScores.length
                    < Math.ceil(allies.length / 2)
            ) {
                continue
            }

            const score =
                this.shrink(
                    base.winRate - 50,
                    base.games,
                ) * 0.2
                + this.average(counterScores) * 0.5
                + this.average(allyScores) * 0.3

            results.push({
                hero,
                score,
                counters: counterScores.length,
                allies: allyScores.length,
            })
        }

        return results
            .sort((a, b) => b.score - a.score)
            .slice(0, limit)
    }
}