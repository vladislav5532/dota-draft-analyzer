import {
    describe,
    it,
    expect,
    beforeEach,
    afterEach,
    vi,
} from 'vitest'

import { Draft } from '../src/models/Draft'

import {
    DotaApiService,
} from '../src/services/DotaApiService'

import {
    StorageService,
} from '../src/services/StorageService'

let storage: Map<string, string>

beforeEach(() => {
    storage = new Map()

    vi.stubGlobal('localStorage', {
        getItem(key: string) {
            return storage.get(key) ?? null
        },

        setItem(key: string, value: string) {
            storage.set(key, value)
        },

        removeItem(key: string) {
            storage.delete(key)
        },

        clear() {
            storage.clear()
        },
    })
})

afterEach(() => {
    vi.unstubAllGlobals()
})

describe('Storage service', () => {
    it('restores an empty draft when storage is empty', () => {
        const draft = StorageService.restoreDraft()

        expect(draft.getSelectedIds()).toEqual([])
    })

    it('saves and restores selected heroes', () => {
        const hero = DotaApiService.getHeroes()[0]!

        const draft = new Draft()
            .withHero('radiant', 0, hero)

        expect(
            StorageService.saveDraft(draft),
        ).toBe(true)

        const restored =
            StorageService.restoreDraft()

        expect(restored.getSelectedIds())
            .toEqual([hero.id])
    })

    it('restores saved match data', () => {
        const sample = {
            matches: [
                {
                    id: 100,
                    radiant: [1, 2, 3, 4, 5],
                    dire: [6, 7, 8, 9, 10],
                    radiantWin: true,
                },
            ],
            cursor: 100,
            exhausted: false,
        }

        expect(
            StorageService.saveSample(sample),
        ).toBe('saved')

        const restored =
            StorageService.restoreSample()

        expect(restored.matches).toEqual(sample.matches)
        expect(restored.cursor).toBe(100)
    })

    it('handles invalid JSON safely', () => {
        storage.set(
            'dota-analyzer:draft:v1',
            'invalid JSON',
        )

        expect(
            StorageService.restoreDraft()
                .getSelectedIds(),
        ).toEqual([])
    })

    it('handles unavailable browser storage', () => {
        vi.stubGlobal('localStorage', {
            setItem() {
                throw new Error('Storage unavailable')
            },
        })

        expect(
            StorageService.saveDraft(new Draft()),
        ).toBe(false)
    })
})