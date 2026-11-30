export function calculateWinRate(
    wins: number,
    games: number,
): number | null {
    if (
        !Number.isFinite(wins)
        || !Number.isFinite(games)
        || games <= 0
        || wins < 0
        || wins > games
    ) {
        return null
    }

    return (wins / games) * 100
}

export function formatWinRate(
    winRate: number | null,
): string {
    return winRate === null
        ? 'Нет данных'
        : `${winRate.toFixed(2)}%`
}

export function calculateAdvantage(
    matchupWinRate: number | null,
    baseWinRate: number | null,
): number | null {
    if (
        matchupWinRate === null
        || baseWinRate === null
    ) {
        return null
    }

    return matchupWinRate - baseWinRate
}