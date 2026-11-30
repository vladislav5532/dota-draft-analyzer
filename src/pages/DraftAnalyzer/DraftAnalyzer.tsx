import Section from '../../components/Section/Section'
import Title from '../../components/Title/Title'
import Text from '../../components/Text/Text'
import Icon from '../../components/Icon/Icon'

const slots = [1, 2, 3, 4, 5]

export default function DraftAnalyzer() {
    return (
        <Section
            title="Анализатор пиков"
            description="
                Выбирайте героев Radiant и Dire
                для анализа составов команд.
            "
        >
            <div className="grid gap-8 lg:grid-cols-2">

                {/* Команда Radiant */}

                <div
                    className="
                        rounded-xl border
                        border-radiant/30
                        bg-dota-panel p-6
                    "
                >
                    <Title
                        level={2}
                        className="mb-6 text-radiant"
                    >
                        Radiant
                    </Title>

                    <div className="space-y-3">
                        {slots.map(slot => (
                            <div
                                key={slot}
                                className="
                                    flex items-center gap-4
                                    rounded-lg border
                                    border-dashed
                                    border-radiant/30
                                    bg-dota-bg p-5
                                    text-dota-muted
                                "
                            >
                                <Icon
                                    name="plus"
                                    className="text-radiant"
                                />

                                <span>
                                    Слот героя {slot}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Команда Dire */}

                <div
                    className="
                        rounded-xl border
                        border-dire/30
                        bg-dota-panel p-6
                    "
                >
                    <Title
                        level={2}
                        className="mb-6 text-dire"
                    >
                        Dire
                    </Title>

                    <div className="space-y-3">
                        {slots.map(slot => (
                            <div
                                key={slot}
                                className="
                                    flex items-center gap-4
                                    rounded-lg border
                                    border-dashed
                                    border-dire/30
                                    bg-dota-bg p-5
                                    text-dota-muted
                                "
                            >
                                <Icon
                                    name="plus"
                                    className="text-dire"
                                />

                                <span>
                                    Слот героя {slot}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Будущая оценка шанса победы */}

            <div
                className="
                    mt-8 rounded-xl border
                    border-dota-border
                    bg-dota-panel p-8
                    text-center
                "
            >
                <Title level={3}>
                    Вероятность победы
                </Title>

                <div
                    className="
                        my-6 grid grid-cols-2
                        text-5xl font-bold
                    "
                >
                    <span className="text-radiant">
                        —%
                    </span>

                    <span className="text-dire">
                        —%
                    </span>
                </div>

                <div
                    className="
                        flex h-4 overflow-hidden
                        rounded-full
                    "
                >
                    <div className="w-1/2 bg-radiant" />

                    <div className="w-1/2 bg-dire" />
                </div>

                <Text
                    variant="muted"
                    className="mt-5"
                >
                    Недостаточно данных для расчёта.
                </Text>
            </div>
        </Section>
    )
}