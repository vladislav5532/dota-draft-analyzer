import { useState } from 'react'

import { Draft } from '../models/Draft'

import type { Hero } from '../models/Hero'
import type { TeamSide } from '../types/statistics.types'

export function useDraft() {
    const [draft, setDraft] = useState(
        () => new Draft(),
    )

    function selectHero(
        side: TeamSide,
        index: number,
        hero: Hero,
    ) {
        setDraft(previous => {
            if (previous.isHeroSelected(hero.id)) {
                return previous
            }

            return previous.withHero(
                side,
                index,
                hero,
            )
        })
    }

    function removeHero(
        side: TeamSide,
        index: number,
    ) {
        setDraft(previous =>
            previous.withHero(side, index, null),
        )
    }

    function reset() {
        setDraft(new Draft())
    }

    return {
        draft,
        selectHero,
        removeHero,
        reset,
    }
}