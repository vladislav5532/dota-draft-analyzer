import { useMemo, useState } from 'react'

import { DotaApiService } from '../services/DotaApiService'

import type {
    HeroAttribute,
} from '../types/api.types'

export type HeroFilter = HeroAttribute | 'any'

export function useHeroes() {
    const [heroes] = useState(
        () => DotaApiService.getHeroes(),
    )

    const [search, setSearch] = useState('')

    const [attribute, setAttribute] =
        useState<HeroFilter>('any')

    const [role, setRole] = useState('any')

    const roles = useMemo(() => {
        return [...new Set(
            heroes.flatMap(hero => [...hero.roles]),
        )].sort()
    }, [heroes])

    const filteredHeroes = useMemo(() => {
        return heroes.filter(hero => {
            const matchesSearch =
                hero.matchesSearch(search)

            const matchesAttribute =
                attribute === 'any'
                || hero.attribute === attribute

            const matchesRole =
                role === 'any'
                || hero.roles.includes(role)

            return matchesSearch
                && matchesAttribute
                && matchesRole
        })
    }, [heroes, search, attribute, role])

    return {
        heroes,
        filteredHeroes,

        search,
        setSearch,

        attribute,
        setAttribute,

        role,
        setRole,
        roles,
    }
}