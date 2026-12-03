import {
    describe,
    it,
    expect,
} from 'vitest'

import { Hero } from '../src/models/Hero'
import { Team } from '../src/models/Team'
import { Draft } from '../src/models/Draft'

import {
    DraftAnalyzerService,
} from '../src/services/DraftAnalyzerService'

import type {
    SampleMatch,
} from '../src/services/DraftSampleService'

import {
    calculateWinRate,
    calculateAdvantage,
} from '../src/utils/calculateWinRate'

function createHero(id: number): Hero {
    return new Hero(
        {
            id,
            name: `npc_dota_hero_test_${id}`,
            localized_name: `Test Hero ${id}`,
            primary_attr: 'str',
            attack_type: 'Melee',
            roles: ['Carry'],
            img: '',
            icon: '',
        },
        '',
        '',
        [],
        '',
    )
}

const heroes = Array.from(
    { length: 10 },
    (_, index) => createHero(index + 1),
)

function createCompleteDraft(): Draft {
    return new Draft(
        new Team('radiant', heroes.slice(0, 5)),
        new Team('dire', heroes.slice(5, 10)),
    )
}

function createMatches(
    count: number,
    radiantWins: number,
): SampleMatch[] {
    return Array.from(
        { length: count },
        (_, index) => ({
            id: index + 1,
            radiant: [1, 2, 3, 4, 5],
            dire: [6, 7, 8, 9, 10],
            radiantWin: index < radiantWins,
        }),
    )
}

describe('Win rate calculations', () => {
    it('calculates a correct win rate', () => {
        expect(
            calculateWinRate(55, 100),
        ).toBeCloseTo(55)
    })

    it('returns null when no games are available', () => {
        expect(
            calculateWinRate(0, 0),
        ).toBeNull()
    })

    it('rejects invalid statistics', () => {
        expect(
            calculateWinRate(20, 10),
        ).toBeNull()

        expect(
            calculateWinRate(-1, 10),
        ).toBeNull()

        expect(
            calculateWinRate(NaN, 10),
        ).toBeNull()
    })

    it('calculates advantage in percentage points', () => {
        expect(
            calculateAdvantage(58, 52),
        ).toBeCloseTo(6)
    })
})

describe('Team model', () => {
    it('creates five empty slots', () => {
        const team = new Team('radiant')

        expect(team.getSlots()).toHaveLength(5)
        expect(team.getCount()).toBe(0)
    })

    it('adds a hero without changing the original team', () => {
        const team = new Team('radiant')

        const updated = team.withHero(
            0,
            createHero(1),
        )

        expect(team.getCount()).toBe(0)
        expect(updated.getCount()).toBe(1)
    })

    it('rejects duplicate heroes', () => {
        const hero = createHero(1)

        expect(() =>
            new Team('radiant', [hero, hero]),
        ).toThrow()
    })

    it('rejects more than five heroes', () => {
        expect(() =>
            new Team(
                'radiant',
                heroes.slice(0, 6),
            ),
        ).toThrow()
    })

    it('rejects invalid slot indexes', () => {
        const team = new Team('radiant')

        expect(() =>
            team.withHero(5, createHero(1)),
        ).toThrow()

        expect(() =>
            team.withHero(-1, createHero(1)),
        ).toThrow()
    })

    it('protects the internal slot array', () => {
        const team = new Team(
            'radiant',
            [createHero(1)],
        )

        const slots = team.getSlots()

        slots[0] = null

        expect(team.getCount()).toBe(1)
    })
})

describe('Draft model', () => {
    it('detects a complete draft', () => {
        expect(
            createCompleteDraft().isComplete(),
        ).toBe(true)
    })

    it('rejects the same hero on opposing teams', () => {
        const hero = createHero(1)

        expect(() =>
            new Draft(
                new Team('radiant', [hero]),
                new Team('dire', [hero]),
            ),
        ).toThrow()
    })

    it('resets both teams', () => {
        const draft = createCompleteDraft()

        const empty = draft.reset()

        expect(empty.getSelectedIds()).toEqual([])
        expect(draft.getSelectedIds()).toHaveLength(10)
    })
})

describe('Draft analyzer service', () => {
    it('calculates individual hero statistics', () => {
        const analyzer =
            new DraftAnalyzerService(
                createMatches(40, 30),
            )

        const statistics =
            analyzer.getHeroStatistics(1)

        expect(statistics.games).toBe(40)
        expect(statistics.wins).toBe(30)
        expect(statistics.winRate).toBeCloseTo(75)
    })

    it('calculates opposite matchup results', () => {
        const analyzer =
            new DraftAnalyzerService(
                createMatches(40, 30),
            )

        const first =
            analyzer.getMatchup(1, 6)

        const second =
            analyzer.getMatchup(6, 1)

        expect(first.winRate).toBeCloseTo(75)
        expect(second.winRate).toBeCloseTo(25)

        expect(first.games).toBe(second.games)

        expect(first.advantage).toBeCloseTo(0)
        expect(second.advantage).toBeCloseTo(0)
    })

    it('calculates allied hero synergy', () => {
        const analyzer =
            new DraftAnalyzerService(
                createMatches(40, 30),
            )

        const synergy =
            analyzer.getSynergy(1, 2)

        expect(synergy.games).toBe(40)
        expect(synergy.wins).toBe(30)
        expect(synergy.winRate).toBeCloseTo(75)
    })

    it('treats allied pairs symmetrically', () => {
        const analyzer =
            new DraftAnalyzerService(
                createMatches(40, 30),
            )

        expect(
            analyzer.getSynergy(1, 2).winRate,
        ).toBe(
            analyzer.getSynergy(2, 1).winRate,
        )
    })

    it('returns no prediction without match data', () => {
        const analyzer =
            new DraftAnalyzerService([])

        const result =
            analyzer.analyze(createCompleteDraft())

        expect(result.radiantChance).toBeNull()
        expect(result.direChance).toBeNull()
    })

    it('does not predict incomplete drafts', () => {
        const analyzer =
            new DraftAnalyzerService(
                createMatches(600, 300),
            )

        const result =
            analyzer.analyze(new Draft())

        expect(result.radiantChance).toBeNull()
        expect(result.direChance).toBeNull()
    })

    it('produces a balanced score for balanced data', () => {
        const analyzer =
            new DraftAnalyzerService(
                createMatches(600, 300),
            )

        const result =
            analyzer.analyze(createCompleteDraft())

        expect(result.radiantChance).toBeCloseTo(50)
        expect(result.direChance).toBeCloseTo(50)

        expect(result.matchups).toHaveLength(25)
        expect(result.radiantSynergy).toHaveLength(10)
        expect(result.direSynergy).toHaveLength(10)
    })

    it('keeps win estimates within valid bounds', () => {
        const analyzer =
            new DraftAnalyzerService(
                createMatches(600, 450),
            )

        const result =
            analyzer.analyze(createCompleteDraft())

        expect(result.radiantChance).not.toBeNull()
        expect(result.direChance).not.toBeNull()

        expect(result.radiantChance!)
            .toBeGreaterThanOrEqual(0)

        expect(result.radiantChance!)
            .toBeLessThanOrEqual(100)

        expect(
            result.radiantChance!
            + result.direChance!,
        ).toBeCloseTo(100)
    })
})