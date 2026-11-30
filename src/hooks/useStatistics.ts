import { useEffect, useState } from 'react'

import { DotaApiService } from '../services/DotaApiService'

import type { HeroStatsDto } from '../types/api.types'

export function useStatistics() {
    const [data, setData] = useState<HeroStatsDto[]>([])

    const [loading, setLoading] = useState(true)

    const [error, setError] = useState<string | null>(null)

    const [version, setVersion] = useState(0)

    useEffect(() => {
        const controller = new AbortController()

        DotaApiService.getHeroStats(controller.signal)
            .then(result => {
                if (!controller.signal.aborted) {
                    setData(result)
                    setError(null)
                }
            })
            .catch((reason: unknown) => {
                if (!controller.signal.aborted) {
                    setError(
                        reason instanceof Error
                            ? reason.message
                            : 'Ошибка загрузки статистики',
                    )
                }
            })
            .finally(() => {
                if (!controller.signal.aborted) {
                    setLoading(false)
                }
            })

        return () => {
            controller.abort()
        }
    }, [version])

    function reload() {
        setLoading(true)
        setError(null)
        setVersion(previous => previous + 1)
    }

    return {
        data,
        loading,
        error,
        reload,
    }
}