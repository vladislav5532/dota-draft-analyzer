import { useNavigate } from 'react-router'

import Button from '../../components/Button/Button'
import Title from '../../components/Title/Title'
import Text from '../../components/Text/Text'
import Icon from '../../components/Icon/Icon'

export default function NotFound() {
    const navigate = useNavigate()

    return (
        <section
            className="
                flex min-h-[65vh]
                flex-col items-center
                justify-center gap-6
                px-4 text-center
            "
        >
            <Icon
                name="alert"
                size={80}
                className="text-dota-red"
            />

            <h1 className="text-8xl font-black text-dota-red">
                404
            </h1>

            <Title level={2}>
                Страница не найдена
            </Title>

            <Text variant="muted">
                Запрашиваемая страница
                не существует или была удалена.
            </Text>

            <Button onClick={() => navigate('/')}>
                <Icon name="home" />

                На главную
            </Button>
        </section>
    )
}