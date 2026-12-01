import {
    useState,
    useRef,
    useEffect,
} from 'react'

import {
    DraftSampleService,
} from '../services/DraftSampleService'

import type {
    DraftSample,
} from '../services/DraftSampleService'

let cachedSample = DraftSampleService.empty()

export function useDraftStatistics() {
    const [sample, setSample] =
        useState<DraftSample>(() => cachedSample)

    const [loading, setLoading] =
        useState(false)

    const [error, setError] =
        useState<string | null>(null)

    const controllerRef =
        useRef<AbortController | null>(null)

    useEffect(() => {
        return () => {
            controllerRef.current?.abort()
            controllerRef.current = null
        }
    }, [])

    async function loadMore() {
        if (
            controllerRef.current
            || sample.exhausted
        ) {
            return
        }

        const controller = new AbortController()

        controllerRef.current = controller

        setLoading(true)
        setError(null)

        try {
            await DraftSampleService.loadBatch(
                sample,
                10,
                controller.signal,
                nextSample => {
                    if (!controller.signal.aborted) {
                        cachedSample = nextSample
                        setSample(nextSample)
                    }
                },
            )
        } catch (reason: unknown) {
            if (!controller.signal.aborted) {
                setError(
                    reason instanceof Error
                        ? reason.message
                        : 'Ошибка загрузки матчей',
                )
            }
        } finally {
            if (controllerRef.current === controller) {
                controllerRef.current = null
                setLoading(false)
            }
        }
    }

    function cancel() {
        controllerRef.current?.abort()
    }

    function clearSample() {
        if (controllerRef.current) {
            return
        }

        cachedSample = DraftSampleService.empty()

        setSample(cachedSample)
        setError(null)
    }

    return {
        sample,
        loading,
        error,
        loadMore,
        cancel,
        clearSample,
    }
}