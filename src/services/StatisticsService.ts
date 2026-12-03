import { DotaApiService } from './DotaApiService'

import type {
    HeroStatsDto,
} from '../types/api.types'

import type {
    HeroStatistics,
    WinRateStatistics,
} from '../types/statistics.types'

import {
    calculateWinRate,
} from '../utils/calculateWinRate'

export type RankFilter =
    | 'all'
    | 'pro'
    | '1'
    | '2'
    | '3'
    | '4'
    | '5'
    | '6'
    | '7'
    | '8'

export class StatisticsService {
    public static getStatistics(
        hero: HeroStatsDto,
        rank: RankFilter = 'all',
    ): WinRateStatistics {
        let wins = 0
        let games = 0

        if (rank === 'pro') {
            wins = hero.pro_win ?? 0
            games = hero.pro_pick ?? 0
        } else {
            const ranks = rank === 'all'
                ? [1, 2, 3, 4, 5, 6, 7, 8]
                : [Number(rank)]

            for (const value of ranks) {
                const pick = hero[`${value}_pick`]
                const win = hero[`${value}_win`]

                if (
                    typeof pick === 'number'
                    && typeof win === 'number'
                    && pick >= 0
                    && win >= 0
                    && win <= pick
                ) {
                    games += pick
                    wins += win
                }
            }
        }

        return {
            games,
            wins,
            winRate: calculateWinRate(wins, games),
        }
    }

    public static transformHeroStats(
        heroes: HeroStatsDto[],
        rank: RankFilter = 'all',
    ): HeroStatistics[] {
        return heroes.map(hero => {
            const id = hero.id ?? hero.hero_id ?? 0

            const localHero =
                DotaApiService.getHeroById(id)

            const statistics =
                this.getStatistics(hero, rank)

            return {
                heroId: id,
                heroName: hero.localized_name
                    || localHero?.name
                    || hero.name
                    || `Hero ${id}`,

                image: localHero?.icon
                    || DotaApiService.getImageUrl(hero.icon),

                ...statistics,
            }
        })
    }
}