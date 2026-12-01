import Title from '../Title/Title'
import Text from '../Text/Text'

interface WinChanceProps {
    radiantChance: number | null
    direChance: number | null
}

export default function WinChance({
    radiantChance,
    direChance,
}: WinChanceProps) {
    const available =
        radiantChance !== null
        && direChance !== null

    return (
        <div
            className="
                space-y-6 rounded-xl
                border border-dota-border
                bg-dota-panel p-6
                md:p-8
            "
        >
            <Title
                level={3}
                className="text-center"
            >
                Оценка шанса победы
            </Title>

            <div className="grid grid-cols-2 gap-4">
                <div className="text-left">
                    <Text variant="success">
                        Radiant
                    </Text>

                    <p className="text-4xl font-black text-radiant md:text-5xl">
                        {radiantChance === null
                            ? '—'
                            : `${radiantChance.toFixed(1)}%`}
                    </p>
                </div>

                <div className="text-right">
                    <Text variant="danger">
                        Dire
                    </Text>

                    <p className="text-4xl font-black text-dire md:text-5xl">
                        {direChance === null
                            ? '—'
                            : `${direChance.toFixed(1)}%`}
                    </p>
                </div>
            </div>

            <div className="flex h-5 overflow-hidden rounded-full bg-dota-border">
                {available && (
                    <>
                        <div
                            className="bg-radiant transition-all duration-500"
                            style={{
                                width: `${radiantChance}%`,
                            }}
                        />

                        <div
                            className="bg-dire transition-all duration-500"
                            style={{
                                width: `${direChance}%`,
                            }}
                        />
                    </>
                )}
            </div>

            <Text
                variant="muted"
                className="text-center text-sm"
            >
                {available
                    ? 'Эвристическая оценка на основе выборки публичных матчей. Не гарантирует победу.'
                    : 'Выберите полный состав и загрузите достаточное количество матчей.'}
            </Text>
        </div>
    )
}