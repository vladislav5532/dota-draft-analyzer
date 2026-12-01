import { DotaApiService } from './DotaApiService'

import type {
    PublicMatchDto,
} from '../types/api.types'

export interface SampleMatch {
    id: number
    radiant: number[]
    dire: number[]
    radiantWin: boolean
}

export interface DraftSample {
    matches: SampleMatch[]
    cursor?: number
    exhausted: boolean
}

export class DraftSampleService {
    public static empty(): DraftSample {
        return {
            matches: [],
            exhausted: false,
        }
    }

    private static parseTeam(
        value: unknown,
    ): number[] {
        if (Array.isArray(value)) {
            return value.map(Number)
        }

        if (typeof value === 'string') {
            return value
                .replace(/[{}\[\]]/g, '')
                .split(',')
                .map(Number)
        }

        return []
    }

    private static normalize(
        match: PublicMatchDto,
    ): SampleMatch | null {
        if (!match) {
            return null
        }

        const id = Number(match.match_id)

        const radiant = this.parseTeam(
            match.radiant_team,
        )

        const dire = this.parseTeam(
            match.dire_team,
        )

        const allHeroes = [
            ...radiant,
            ...dire,
        ]

        if (
            !Number.isSafeInteger(id)
            || id <= 0
            || radiant.length !== 5
            || dire.length !== 5
            || allHeroes.some(heroId =>
                !Number.isInteger(heroId)
                || heroId <= 0,
            )
            || new Set(allHeroes).size !== 10
            || typeof match.radiant_win !== 'boolean'
        ) {
            return null
        }

        return {
            id,
            radiant,
            dire,
            radiantWin: match.radiant_win,
        }
    }

    public static async loadBatch(
        previous: DraftSample,
        pages: number,
        signal: AbortSignal,
        onProgress: (sample: DraftSample) => void,
    ): Promise<DraftSample> {
        let sample = previous

        const matches = new Map(
            previous.matches.map(match => [
                match.id,
                match,
            ]),
        )

        for (let page = 0; page < pages; page++) {
            if (signal.aborted || sample.exhausted) {
                break
            }

            if (page > 0) {
                await new Promise<void>(resolve =>
                    setTimeout(resolve, 1200),
                )
            }

            if (signal.aborted) {
                break
            }

            const rows =
                await DotaApiService.getPublicMatches(
                    signal,
                    sample.cursor,
                )

            if (signal.aborted) {
                break
            }

            const ids = rows
                .filter(Boolean)
                .map(row => Number(row.match_id))
                .filter(id =>
                    Number.isSafeInteger(id) && id > 0,
                )

            if (ids.length === 0) {
                sample = {
                    ...sample,
                    exhausted: true,
                }

                onProgress(sample)
                break
            }

            const cursor = Math.min(...ids)

            if (
                sample.cursor !== undefined
                && cursor >= sample.cursor
            ) {
                sample = {
                    ...sample,
                    exhausted: true,
                }

                onProgress(sample)
                break
            }

            for (const row of rows) {
                const match = this.normalize(row)

                if (match) {
                    matches.set(match.id, match)
                }
            }

            sample = {
                matches: [...matches.values()],
                cursor,
                exhausted: false,
            }

            onProgress(sample)
        }

        return sample
    }
}