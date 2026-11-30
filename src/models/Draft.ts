import { Team } from './Team'
import type { Hero } from './Hero'
import type { TeamSide } from '../types/statistics.types'

export class Draft {
    public readonly radiant: Team
    public readonly dire: Team

    constructor(
        radiant = new Team('radiant'),
        dire = new Team('dire'),
    ) {
        if (
            radiant.side !== 'radiant'
            || dire.side !== 'dire'
        ) {
            throw new Error('Неверные стороны команд')
        }

        const allHeroes = [
            ...radiant.getHeroes(),
            ...dire.getHeroes(),
        ]

        const ids = allHeroes.map(hero => hero.id)

        if (new Set(ids).size !== ids.length) {
            throw new Error('Герои не должны повторяться')
        }

        this.radiant = radiant
        this.dire = dire
    }

    public isHeroSelected(heroId: number): boolean {
        return this.radiant.hasHero(heroId)
            || this.dire.hasHero(heroId)
    }

    public getSelectedIds(): number[] {
        return [
            ...this.radiant.getHeroes(),
            ...this.dire.getHeroes(),
        ].map(hero => hero.id)
    }

    public withHero(
        side: TeamSide,
        index: number,
        hero: Hero | null,
    ): Draft {
        if (side === 'radiant') {
            return new Draft(
                this.radiant.withHero(index, hero),
                this.dire,
            )
        }

        return new Draft(
            this.radiant,
            this.dire.withHero(index, hero),
        )
    }

    public isComplete(): boolean {
        return this.radiant.isFull()
            && this.dire.isFull()
    }

    public reset(): Draft {
        return new Draft()
    }
}