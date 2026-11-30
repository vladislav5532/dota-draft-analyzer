import type {
    AbilityDto,
    AttributeDto,
    DataValue,
} from '../types/api.types'

export class Ability {
    public readonly key: string
    public readonly name: string
    public readonly image: string
    public readonly description: string
    public readonly behavior: string
    public readonly damageType: string
    public readonly attributes: AttributeDto[]
    public readonly manaCost: DataValue | undefined
    public readonly cooldown: DataValue | undefined
    public readonly lore: string

    constructor(
        key: string,
        data: AbilityDto,
        image: string,
    ) {
        this.key = key
        this.name = data.dname || key
        this.image = image
        this.description = data.desc || ''

        this.behavior = Array.isArray(data.behavior)
            ? data.behavior.join(', ')
            : data.behavior || ''

        this.damageType = data.dmg_type || ''

        this.attributes = Array.isArray(data.attrib)
            ? data.attrib
            : []

        this.manaCost = data.mc
        this.cooldown = data.cd
        this.lore = data.lore || ''
    }

    public getDescription(): string {
        return this.description || 'Описание отсутствует'
    }
}