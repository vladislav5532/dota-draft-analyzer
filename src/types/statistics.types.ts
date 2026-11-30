export interface WinRateStatistics {
    games: number
    wins: number
    winRate: number | null
}

export interface HeroStatistics extends WinRateStatistics {
    heroId: number
    heroName: string
    image: string
}

export interface MatchupStatistics extends WinRateStatistics {
    heroId: number
    enemyId: number
    advantage: number | null
}

export interface SynergyStatistics extends WinRateStatistics {
    firstHeroId: number
    secondHeroId: number
}

export type TeamSide = 'radiant' | 'dire'

export interface DraftResult {
    radiantChance: number | null
    direChance: number | null

    matchups: MatchupStatistics[]

    radiantSynergy: SynergyStatistics[]
    direSynergy: SynergyStatistics[]

    warnings: string[]
}