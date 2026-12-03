import { GameEntity } from './GameEntity'

import type {
    ItemDto,
    AttributeDto,
    ItemAbilityDto,
    DataValue,
} from '../types/api.types'

export class Item extends GameEntity<string> {
    public readonly gameId: number | undefined
    public readonly quality: string
    public readonly tier: number | undefined

    public readonly attributes: AttributeDto[]
    public readonly abilities: ItemAbilityDto[]
    public readonly components: string[]
    public readonly hints: string[]

    public readonly lore: string
    public readonly notes: string
    public readonly cooldown: DataValue | undefined
    public readonly manaCost: DataValue | undefined

    private readonly cost: number | null
    private readonly description: string

    constructor(
        key: string,
        data: ItemDto,
        image: string,
    ) {
        super(
            key,
            data.dname || key.replaceAll('_', ' '),
            image,
        )

        this.gameId = data.id
        this.cost = data.cost ?? null
        this.quality = data.qual || 'other'
        this.tier = data.tier

        this.attributes = Array.isArray(data.attrib)
            ? data.attrib
            : []

        this.abilities = Array.isArray(data.abilities)
            ? data.abilities
            : []

        this.components = [...(data.components ?? [])]

        this.hints = Array.isArray(data.hint)
            ? data.hint
            : data.hint
                ? [data.hint]
                : []

        this.description = data.desc || ''
        this.lore = data.lore || ''
        this.notes = data.notes || ''

        this.cooldown = data.cd
        this.manaCost = data.mc
    }

    public getCost(): number | null {
        return this.cost
    }

    public isNeutral(): boolean {
        return (this.tier !== undefined && this.tier > 0)
            || this.quality === 'neutral'
    }

    public isRecipe(): boolean {
        return this.id.startsWith('recipe_')
    }

    public getCategory(): string {
        if (this.isRecipe()) {
            return 'Рецепт'
        }

        if (this.isNeutral()) {
            return 'Нейтральный'
        }

        return this.quality
    }

    public getDescription(): string {
        return this.description
            || this.abilities
                .map(ability => ability.description || '')
                .filter(Boolean)
                .join('\n')
            || this.hints.join('\n')
            || this.lore
            || 'Описание отсутствует'
    }

    public override matchesSearch(query: string): boolean {
        return super.matchesSearch(query)
            || this.id.includes(query.trim().toLowerCase())
    }
}