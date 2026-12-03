import { Draft } from '../models/Draft'
import { Team } from '../models/Team'

import { DotaApiService } from './DotaApiService'

import type {
    DraftSample,
    SampleMatch,
} from './DraftSampleService'

import type { Hero } from '../models/Hero'

export type StorageStatus =
    | 'saved'
    | 'limited'
    | 'unavailable'

function isRecord(
    value: unknown,
): value is Record<string, unknown> {
    return typeof value === 'object'
        && value !== null
        && !Array.isArray(value)
}

function isPositiveInteger(
    value: unknown,
): value is number {
    return typeof value === 'number'
        && Number.isSafeInteger(value)
        && value > 0
}

function isTeam(
    value: unknown,
): value is number[] {
    return Array.isArray(value)
        && value.length === 5
        && value.every(isPositiveInteger)
        && new Set(value).size === 5
}

function isSampleMatch(
    value: unknown,
): value is SampleMatch {
    if (!isRecord(value)) {
        return false
    }

    return isPositiveInteger(value.id)
        && isTeam(value.radiant)
        && isTeam(value.dire)
        && new Set([
            ...value.radiant,
            ...value.dire,
        ]).size === 10
        && typeof value.radiantWin === 'boolean'
}

export class StorageService {
    private static readonly DRAFT_KEY =
        'dota-analyzer:draft:v1'

    private static readonly SAMPLE_KEY =
        'dota-analyzer:sample:v1'

    public static readonly MAX_SAVED_MATCHES = 10000

    private static read(key: string): unknown {
        try {
            const value = localStorage.getItem(key)

            return value === null
                ? null
                : JSON.parse(value)
        } catch {
            return null
        }
    }

    private static write(
        key: string,
        value: unknown,
    ): boolean {
        try {
            localStorage.setItem(
                key,
                JSON.stringify(value),
            )

            return true
        } catch {
            return false
        }
    }

    public static saveDraft(draft: Draft): boolean {
        return this.write(
            this.DRAFT_KEY,
            {
                radiant: draft.radiant
                    .getSlots()
                    .map(hero => hero?.id ?? null),

                dire: draft.dire
                    .getSlots()
                    .map(hero => hero?.id ?? null),
            },
        )
    }

    public static restoreDraft(): Draft {
        const data = this.read(this.DRAFT_KEY)

        if (!isRecord(data)) {
            return new Draft()
        }

        function restoreTeam(
            values: unknown,
        ): (Hero | null)[] {
            if (
                !Array.isArray(values)
                || values.length !== 5
            ) {
                return []
            }

            return values.map(id => {
                if (!isPositiveInteger(id)) {
                    return null
                }

                return DotaApiService.getHeroById(id)
                    ?? null
            })
        }

        try {
            return new Draft(
                new Team(
                    'radiant',
                    restoreTeam(data.radiant),
                ),
                new Team(
                    'dire',
                    restoreTeam(data.dire),
                ),
            )
        } catch {
            return new Draft()
        }
    }

    public static saveSample(
        sample: DraftSample,
    ): StorageStatus {
        const limited =
            sample.matches.length > this.MAX_SAVED_MATCHES

        const matches = [...sample.matches]
            .sort((a, b) => b.id - a.id)
            .slice(0, this.MAX_SAVED_MATCHES)

        const cursor = limited
            ? matches.at(-1)?.id
            : sample.cursor

        const saved = this.write(
            this.SAMPLE_KEY,
            {
                matches,
                cursor,
                exhausted: limited
                    ? false
                    : sample.exhausted,
            },
        )

        if (!saved) {
            return 'unavailable'
        }

        return limited ? 'limited' : 'saved'
    }

    public static restoreSample(): DraftSample {
        const data = this.read(this.SAMPLE_KEY)

        if (
            !isRecord(data)
            || !Array.isArray(data.matches)
        ) {
            return {
                matches: [],
                exhausted: false,
            }
        }

        const unique = new Map<number, SampleMatch>()

        for (const match of data.matches) {
            if (isSampleMatch(match)) {
                unique.set(match.id, match)
            }
        }

        const matches = [...unique.values()]
            .sort((a, b) => b.id - a.id)
            .slice(0, this.MAX_SAVED_MATCHES)

        const lastId = matches.at(-1)?.id

        const cursor = isPositiveInteger(data.cursor)
            ? lastId === undefined
                ? data.cursor
                : Math.min(data.cursor, lastId)
            : lastId

        return {
            matches,
            ...(cursor === undefined
                ? {}
                : { cursor }),
            exhausted: data.exhausted === true,
        }
    }
}