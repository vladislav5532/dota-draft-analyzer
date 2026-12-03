import Section from '../../components/Section/Section'
import Card from '../../components/Card/Card'
import Text from '../../components/Text/Text'
import Avatar from '../../components/Avatar/Avatar'
import Icon from '../../components/Icon/Icon'
import Tooltip from '../../components/Tooltip/Tooltip'
import Link from '../../components/Link/Link'

export default function Contacts() {
    return (
        <Section
            title="Контакты"
            description="Информация о разработчике проекта"
        >
            <div className="max-w-2xl space-y-6">
                <Card title="Разработчик">
                    <div className="flex items-center gap-5">
                        <Avatar
                            name="Dota Developer"
                            size={80}
                        />

                        <div>
                            <Text>
                                Dota Draft Analyzer
                            </Text>

                            <Text variant="muted">
                                Учебный frontend-проект
                            </Text>
                        </div>
                    </div>
                </Card>

                <Card title="Обратная связь">
                    <div className="flex items-center gap-3">
                        <Tooltip text="Репозиторий проекта">
                            <Icon name="github" />
                        </Tooltip>

                        <Link
                            href="https://github.com/"
                            external
                        >
                           https://github.com/vladislav5532/
                        </Link>
                    </div>

                    <div className="flex items-center gap-3">
                        <Tooltip text="Электронная почта">
                            <Icon name="mail" />
                        </Tooltip>

                        <Text variant="muted">
                            vlad_galkin@inbox.ru
                        </Text>
                    </div>
                </Card>
            </div>
        </Section>
    )
}