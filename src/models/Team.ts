import type { Hero } from './Hero'
import type { TeamSide } from '../types/statistics.types'

export class Team {
    public static readonly MAX_HEROES = 5

    public readonly side: TeamSide

    private readonly slots: readonly (Hero | null)[]

    constructor(
        side: TeamSide,
        heroes: readonly (Hero | null)[] = [],
    ) {
        this.side = side

        if (heroes.length > Team.MAX_HEROES) {
            throw new Error('В команде может быть только 5 героев')
        }

        const ids = heroes
            .filter(hero => hero !== null)
            .map(hero => hero.id)

        if (new Set(ids).size !== ids.length) {
            throw new Error('Герои не должны повторяться')
        }

        this.slots = Array.from(
            { length: Team.MAX_HEROES },
            (_, index) => heroes[index] ?? null,
        )
    }

    public getSlots(): (Hero | null)[] {
        return [...this.slots]
    }

    public getHeroes(): Hero[] {
        return this.slots.filter(
            (hero): hero is Hero => hero !== null,
        )
    }

    public hasHero(heroId: number): boolean {
        return this.slots.some(
            hero => hero?.id === heroId,
        )
    }

    public getCount(): number {
        return this.getHeroes().length
    }

    public isFull(): boolean {
        return this.getCount() === Team.MAX_HEROES
    }

    public withHero(
        index: number,
        hero: Hero | null,
    ): Team {
        if (
            !Number.isInteger(index)
            || index < 0
            || index >= Team.MAX_HEROES
        ) {
            throw new Error('Неверный номер слота')
        }

        const nextSlots = this.getSlots()

        nextSlots[index] = hero

        return new Team(this.side, nextSlots)
    }
}