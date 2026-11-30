import { useParams } from 'react-router'

import Section from '../../components/Section/Section'
import Text from '../../components/Text/Text'
import Link from '../../components/Link/Link'

export default function HeroDetails() {
    const { id } = useParams<{ id: string }>()

    return (
        <Section title="Информация о герое">
            <Text variant="muted">
                Идентификатор героя: {id}
            </Text>

            <Text className="my-5">
                Здесь будут отображаться характеристики,
                способности и описание выбранного героя.
            </Text>

            <Link href="/heroes">
                Вернуться к списку героев
            </Link>
        </Section>
    )
}