import Section from '../../components/Section/Section'
import Card from '../../components/Card/Card'
import Icon from '../../components/Icon/Icon'

export default function Statistics() {
    return (
        <Section
            title="Статистика Dota 2"
            description="
                Винрейты, популярность
                и эффективность героев.
            "
        >
            <div
                className="
                    grid grid-cols-1 gap-6
                    md:grid-cols-3
                "
            >
                <Card
                    title="Винрейт"
                    description="
                        Процент побед каждого героя.
                    "
                >
                    <Icon
                        name="trophy"
                        size={48}
                        className="text-dota-gold"
                    />
                </Card>

                <Card
                    title="Популярность"
                    description="
                        Частота выбора героев в матчах.
                    "
                >
                    <Icon
                        name="users"
                        size={48}
                        className="text-dota-red"
                    />
                </Card>

                <Card
                    title="Контрпики"
                    description="
                        Эффективность героев
                        против противников.
                    "
                >
                    <Icon
                        name="swords"
                        size={48}
                        className="text-radiant"
                    />
                </Card>
            </div>
        </Section>
    )
}