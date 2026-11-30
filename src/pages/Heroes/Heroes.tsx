import Section from '../../components/Section/Section'
import Card from '../../components/Card/Card'
import Icon from '../../components/Icon/Icon'
import Text from '../../components/Text/Text'

export default function Heroes() {
    return (
        <Section
            title="Герои Dota 2"
            description="
                Изучайте героев, их способности,
                характеристики и игровые роли.
            "
        >
            <Card title="Каталог героев">
                <Icon
                    name="users"
                    size={48}
                    className="text-dota-red"
                />

                <Text variant="muted">
                    Каталог будет подключён
                    к базе игровых данных Dota 2.
                </Text>
            </Card>
        </Section>
    )
}