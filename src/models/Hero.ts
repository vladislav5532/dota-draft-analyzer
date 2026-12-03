import { GameEntity } from './GameEntity'
import type { Ability } from './Ability'

import type {
    HeroDto,
    HeroAttribute,
} from '../types/api.types'

export const attributeNames: Record<HeroAttribute, string> = {
    str: 'Сила',
    agi: 'Ловкость',
    int: 'Интеллект',
    all: 'Универсальный',
}

export class Hero extends GameEntity<number> {
    public readonly internalName: string
    public readonly attribute: HeroAttribute
    public readonly attackType: string
    public readonly roles: readonly string[]
    public readonly icon: string
    public readonly abilities: readonly Ability[]
    public readonly lore: string

    private readonly data: HeroDto

    constructor(
        data: HeroDto,
        image: string,
        icon: string,
        abilities: Ability[],
        lore: string,
    ) {
        super(data.id, data.localized_name, image)

        this.data = { ...data }

        this.internalName = data.name
        this.attribute = data.primary_attr
        this.attackType = data.attack_type
        this.roles = [...(data.roles ?? [])]
        this.icon = icon
        this.abilities = [...abilities]
        this.lore = lore
    }

    public getAttributeName(): string {
        return attributeNames[this.attribute]
            ?? this.attribute
    }

    public getDescription(): string {
        return this.lore
            || `${this.name} — ${this.getAttributeName()}`
    }

    public getStrength(): number | undefined {
        return this.data.base_str
    }

    public getAgility(): number | undefined {
        return this.data.base_agi
    }

    public getIntelligence(): number | undefined {
        return this.data.base_int
    }

    public getMovementSpeed(): number | undefined {
        return this.data.move_speed
    }

    public getStats() {
        return {
            strength: this.data.base_str,
            agility: this.data.base_agi,
            intelligence: this.data.base_int,

            strengthGain: this.data.str_gain,
            agilityGain: this.data.agi_gain,
            intelligenceGain: this.data.int_gain,

            baseHealth: this.data.base_health,
            baseMana: this.data.base_mana,
            baseArmor: this.data.base_armor,

            attackMin: this.data.base_attack_min,
            attackMax: this.data.base_attack_max,

            moveSpeed: this.data.move_speed,
            attackRange: this.data.attack_range,
            magicResistance: this.data.base_mr,
        }
    }

    public override matchesSearch(query: string): boolean {
        const value = query.trim().toLowerCase()

        return super.matchesSearch(value)
            || this.internalName.toLowerCase().includes(value)
            || this.roles.some(role =>
                role.toLowerCase().includes(value),
            )
    }
}