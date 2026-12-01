import heroesJson from '../data/heroes.json'
import itemsJson from '../data/items.json'
import abilitiesJson from '../data/abilities.json'
import heroAbilitiesJson from '../data/hero_abilities.json'
import heroLoreJson from '../data/hero_lore.json'

import { Hero } from '../models/Hero'
import { Item } from '../models/Item'
import { Ability } from '../models/Ability'

import type {
    HeroDto,
    ItemDto,
    AbilityDto,
    HeroAbilitiesDto,
    HeroStatsDto,
    MatchupDto,
    PublicMatchDto,
} from '../types/api.types'

const HERO_DATA =
    heroesJson as unknown as Record<string, HeroDto>

const ITEM_DATA =
    itemsJson as unknown as Record<string, ItemDto>

const ABILITY_DATA =
    abilitiesJson as unknown as Record<string, AbilityDto>

const HERO_ABILITIES =
    heroAbilitiesJson as unknown as Record<string, HeroAbilitiesDto>

const HERO_LORE =
    heroLoreJson as unknown as Record<string, string>

export class DotaApiService {
    private static readonly API_URL =
        'https://api.opendota.com/api'

    private static readonly CDN_URL =
        'https://cdn.cloudflare.steamstatic.com'

    private static heroesCache: Hero[] | null = null
    private static itemsCache: Item[] | null = null

    public static getImageUrl(path?: string): string {
        if (!path) {
            return ''
        }

        if (/^https?:\/\//i.test(path)) {
            return path
        }

        return `${this.CDN_URL}/${path.replace(/^\/+/, '')}`
    }

    private static createAbilities(
        heroName: string,
    ): Ability[] {
        const keys = HERO_ABILITIES[heroName]?.abilities ?? []

        return [...new Set(keys)]
            .filter(key => {
                return key !== 'generic_hidden'
                    && !key.startsWith('special_bonus')
                    && ABILITY_DATA[key]?.dname
            })
            .map(key => {
                const data = ABILITY_DATA[key]!

                return new Ability(
                    key,
                    data,
                    this.getImageUrl(data.img),
                )
            })
    }

    public static getHeroes(): Hero[] {
        if (this.heroesCache) {
            return [...this.heroesCache]
        }

        this.heroesCache = Object.values(HERO_DATA)
            .filter(hero => {
                return hero.id > 0
                    && Boolean(hero.localized_name)
            })
            .map(data => {
                const shortName = data.name.replace(
                    'npc_dota_hero_',
                    '',
                )

                const lore =
                    HERO_LORE[shortName]
                    || HERO_LORE[data.name]
                    || ''

                return new Hero(
                    data,
                    this.getImageUrl(data.img),
                    this.getImageUrl(data.icon),
                    this.createAbilities(data.name),
                    lore,
                )
            })
            .sort((a, b) =>
                a.name.localeCompare(b.name),
            )

        return [...this.heroesCache]
    }

    public static getHeroById(
        id: number,
    ): Hero | undefined {
        return this.getHeroes().find(
            hero => hero.id === id,
        )
    }

    public static getItems(): Item[] {
        if (this.itemsCache) {
            return [...this.itemsCache]
        }

        this.itemsCache = Object.entries(ITEM_DATA)
            .map(([key, data]) => {
                return new Item(
                    key,
                    data,
                    this.getImageUrl(data.img),
                )
            })
            .sort((a, b) =>
                a.name.localeCompare(b.name),
            )

        return [...this.itemsCache]
    }

    public static getItemById(
        id: string,
    ): Item | undefined {
        return this.getItems().find(
            item => item.id === id,
        )
    }

    private static async request<T>(
        endpoint: string,
        signal?: AbortSignal,
    ): Promise<T> {
        const response = await fetch(
            `${this.API_URL}${endpoint}`,
            { signal },
        )

        if (!response.ok) {
            throw new Error(
                `OpenDota API: HTTP ${response.status}`,
            )
        }

        return await response.json() as T
    }

    public static async getHeroStats(
        signal?: AbortSignal,
    ): Promise<HeroStatsDto[]> {
        const data = await this.request<HeroStatsDto[]>(
            '/heroStats',
            signal,
        )

        if (!Array.isArray(data)) {
            throw new Error('Некорректный ответ API')
        }

        return data
    }

    public static async getMatchups(
        heroId: number,
        signal?: AbortSignal,
    ): Promise<MatchupDto[]> {
        return this.request<MatchupDto[]>(
            `/heroes/${heroId}/matchups`,
            signal,
        )
    }

    public static async getPublicMatches(
    signal?: AbortSignal,
    lessThanMatchId?: number,
): Promise<PublicMatchDto[]> {
    const query = lessThanMatchId === undefined
        ? ''
        : `?less_than_match_id=${lessThanMatchId}`

    const data = await this.request<PublicMatchDto[]>(
        `/publicMatches${query}`,
        signal,
    )

    if (!Array.isArray(data)) {
        throw new Error('Некорректный ответ OpenDota')
    }

    return data
}
}