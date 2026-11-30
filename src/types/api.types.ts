export type HeroAttribute = 'str' | 'agi' | 'int' | 'all'

export type DataValue =
    | string
    | number
    | boolean
    | (string | number)[]

export interface HeroDto {
    id: number
    name: string
    localized_name: string
    primary_attr: HeroAttribute
    attack_type: string
    roles: string[]
    img: string
    icon: string

    base_health?: number
    base_mana?: number
    base_armor?: number

    base_attack_min?: number
    base_attack_max?: number

    base_str?: number
    base_agi?: number
    base_int?: number

    str_gain?: number
    agi_gain?: number
    int_gain?: number

    move_speed?: number
    attack_range?: number
    base_mr?: number
}

export interface AttributeDto {
    key?: string
    header?: string
    display?: string
    value?: DataValue
    footer?: string
}

export interface AbilityDto {
    dname?: string
    desc?: string
    img?: string
    behavior?: string | string[]
    dmg_type?: string
    attrib?: AttributeDto[]
    mc?: DataValue
    cd?: DataValue
    lore?: string
}

export interface HeroAbilitiesDto {
    abilities?: string[]

    talents?: {
        name: string
        level: number
    }[]
}

export interface ItemAbilityDto {
    type?: string
    title?: string
    description?: string
}

export interface ItemDto {
    id?: number
    dname?: string
    img?: string
    cost?: number
    qual?: string
    tier?: number
    lore?: string
    desc?: string
    notes?: string
    hint?: string | string[]
    attrib?: AttributeDto[]
    abilities?: ItemAbilityDto[]
    components?: string[] | null
    mc?: DataValue
    cd?: DataValue
    charges?: DataValue
}

export interface HeroStatsDto extends HeroDto {
    hero_id?: number

    pro_pick?: number
    pro_win?: number
    pro_ban?: number

    pub_pick?: number
    pub_win?: number

    turbo_picks?: number
    turbo_wins?: number

    [key: `${number}_pick`]: number | undefined
    [key: `${number}_win`]: number | undefined
}

export interface MatchupDto {
    hero_id: number
    games_played: number
    wins: number
}

export interface PublicMatchDto {
    match_id: number
    radiant_win: boolean
    radiant_team: string | number[]
    dire_team: string | number[]
    start_time?: number
}