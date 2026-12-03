import {
    isRouteErrorResponse,
    useRouteError,
} from 'react-router'

import Button from '../Button/Button'
import Title from '../Title/Title'
import Text from '../Text/Text'
import Icon from '../Icon/Icon'

export default function RouteError() {
    const error = useRouteError()

    const message = isRouteErrorResponse(error)
        ? `Ошибка HTTP ${error.status}`
        : 'Не удалось загрузить страницу.'

    return (
        <section className="flex min-h-screen flex-col items-center justify-center gap-6 p-6 text-center">
            <Icon
                name="alert"
                size={64}
                className="text-dota-red"
            />

            <Title level={1}>
                Произошла ошибка
            </Title>

            <Text variant="muted">
                {message}
            </Text>

            <div className="flex flex-wrap justify-center gap-3">
                <Button
                    onClick={() => window.location.reload()}
                >
                    Повторить
                </Button>

                <Button
                    variant="outline"
                    onClick={() =>
                        window.location.assign(
                            import.meta.env.BASE_URL,
                        )
                    }
                >
                    На главную
                </Button>
            </div>
        </section>
    )
}