import { useMemo, useState } from 'react'

import { DotaApiService } from '../services/DotaApiService'

export type ItemFilter =
    | 'any'
    | 'regular'
    | 'neutral'
    | 'recipe'

export type ItemSort =
    | 'name'
    | 'price-asc'
    | 'price-desc'

export function useItems() {
    const [items] = useState(
        () => DotaApiService.getItems(),
    )

    const [search, setSearch] = useState('')

    const [category, setCategory] =
        useState<ItemFilter>('any')

    const [sort, setSort] =
        useState<ItemSort>('name')

    const filteredItems = useMemo(() => {
        const result = items.filter(item => {
            if (!item.matchesSearch(search)) {
                return false
            }

            switch (category) {
                case 'neutral':
                    return item.isNeutral()

                case 'recipe':
                    return item.isRecipe()

                case 'regular':
                    return !item.isNeutral()
                        && !item.isRecipe()

                default:
                    return true
            }
        })

        return result.sort((a, b) => {
            if (sort === 'price-asc') {
                return (a.getCost() ?? Infinity)
                    - (b.getCost() ?? Infinity)
                    || a.name.localeCompare(b.name)
            }

            if (sort === 'price-desc') {
                return (b.getCost() ?? -1)
                    - (a.getCost() ?? -1)
                    || a.name.localeCompare(b.name)
            }

            return a.name.localeCompare(b.name)
        })
    }, [items, search, category, sort])

    return {
        items,
        filteredItems,

        search,
        setSearch,

        category,
        setCategory,

        sort,
        setSort,
    }
}