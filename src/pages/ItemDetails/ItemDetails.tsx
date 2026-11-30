import { useParams } from 'react-router'

import Section from '../../components/Section/Section'
import Text from '../../components/Text/Text'
import Link from '../../components/Link/Link'

export default function ItemDetails() {
    const { id } = useParams<{ id: string }>()

    return (
        <Section title="Информация о предмете">
            <Text variant="muted">
                Идентификатор предмета: {id}
            </Text>

            <Text className="my-5">
                Здесь будут отображаться
                стоимость, характеристики,
                описание и способности предмета.
            </Text>

            <Link href="/items">
                Вернуться к списку предметов
            </Link>
        </Section>
    )
}