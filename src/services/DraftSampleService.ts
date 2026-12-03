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
    private static readonly API_URL =
        'https://api.opendota.com/api'

    private static readonly BATCH_SIZE = 2000

    private static readonly FAST_PAGES = 3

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

    private static async getFastMatches(
        cursor: number | undefined,
        signal: AbortSignal,
    ): Promise<PublicMatchDto[]> {
        const safeCursor =
            cursor !== undefined
            && Number.isSafeInteger(cursor)
            && cursor > 0
                ? cursor
                : Number.MAX_SAFE_INTEGER

        const sql = `
            SELECT
                match_id,
                radiant_win,
                radiant_team,
                dire_team
            FROM public_matches
            WHERE match_id < ${safeCursor}
                AND avg_rank_tier >= 0
                AND radiant_win IS NOT NULL
                AND cardinality(radiant_team) = 5
                AND cardinality(dire_team) = 5
            ORDER BY match_id DESC
            LIMIT ${this.BATCH_SIZE}
        `

        const url =
            `${this.API_URL}/explorer?sql=`
            + encodeURIComponent(sql)

        const response = await fetch(url, {
            signal: AbortSignal.any([
                signal,
                AbortSignal.timeout(20000),
            ]),
        })

        if (response.status === 429) {
            throw new Error(
                'OpenDota HTTP 429: превышен лимит запросов',
            )
        }

        if (!response.ok) {
            throw new Error(
                `Explorer HTTP ${response.status}`,
            )
        }

        const data = await response.json()

        if (data.err || !Array.isArray(data.rows)) {
            throw new Error(
                'Explorer не вернул список матчей',
            )
        }

        return data.rows as PublicMatchDto[]
    }

    private static async delay(
        milliseconds: number,
    ): Promise<void> {
        await new Promise<void>(resolve =>
            setTimeout(resolve, milliseconds),
        )
    }

    public static async loadBatch(
        previous: DraftSample,
        pages: number,
        signal: AbortSignal,
        onProgress: (sample: DraftSample) => void,
    ): Promise<DraftSample> {
        let sample = previous

        let fastMode = true

        const matches = new Map(
            previous.matches.map(match => [
                match.id,
                match,
            ]),
        )

        const initialCount = matches.size

        const targetCount =
            initialCount
            + this.BATCH_SIZE * this.FAST_PAGES

        for (
            let page = 0;
            page < (fastMode ? this.FAST_PAGES : pages);
            page++
        ) {
            if (
                signal.aborted
                || sample.exhausted
                || matches.size >= targetCount
            ) {
                break
            }

            if (page > 0) {
                await this.delay(1200)
            }

            if (signal.aborted) {
                break
            }

            let rows: PublicMatchDto[]

            if (fastMode) {
                try {
                    rows = await this.getFastMatches(
                        sample.cursor,
                        signal,
                    )
                } catch (error: unknown) {
                    if (signal.aborted) {
                        break
                    }

                    if (
                        error instanceof Error
                        && error.message.includes('429')
                    ) {
                        throw error
                    }

                    console.warn(
                        'Explorer недоступен. Используем publicMatches.',
                        error,
                    )

                    fastMode = false

                    await this.delay(1200)

                    if (signal.aborted) {
                        break
                    }

                    rows =
                        await DotaApiService.getPublicMatches(
                            signal,
                            sample.cursor,
                        )
                }
            } else {
                rows =
                    await DotaApiService.getPublicMatches(
                        signal,
                        sample.cursor,
                    )
            }

            if (signal.aborted) {
                break
            }

            const ids = rows
                .filter(Boolean)
                .map(row => Number(row.match_id))
                .filter(id =>
                    Number.isSafeInteger(id)
                    && id > 0,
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

            const before = matches.size

            for (const row of rows) {
                const match = this.normalize(row)

                if (match) {
                    matches.set(match.id, match)
                }
            }

            console.info(
                '[Draft Analyzer]',
                {
                    source: fastMode
                        ? 'Explorer'
                        : 'PublicMatches',

                    received: rows.length,
                    added: matches.size - before,
                    total: matches.size,
                },
            )

            sample = {
                matches: [...matches.values()],
                cursor,
                exhausted: false,
            }

            onProgress(sample)
        }

        if (
            !signal.aborted
            && !sample.exhausted
            && matches.size === initialCount
        ) {
            throw new Error(
                'API не вернул новых корректных матчей',
            )
        }

        return sample
    }
}