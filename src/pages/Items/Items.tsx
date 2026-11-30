import Section from '../../components/Section/Section'
import Card from '../../components/Card/Card'
import Icon from '../../components/Icon/Icon'
import Text from '../../components/Text/Text'

export default function Items() {
    return (
        <Section
            title="Предметы Dota 2"
            description="
                Стоимость, характеристики
                и способности игровых предметов.
            "
        >
            <Card title="Каталог предметов">
                <Icon
                    name="items"
                    size={48}
                    className="text-dota-gold"
                />

                <Text variant="muted">
                    Здесь будет отображаться
                    база игровых предметов.
                </Text>
            </Card>
        </Section>
    )
}