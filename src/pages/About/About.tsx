import Section from '../../components/Section/Section'
import Card from '../../components/Card/Card'
import Text from '../../components/Text/Text'
import Title from '../../components/Title/Title'

const technologies = [
    'React',
    'TypeScript',
    'Tailwind CSS',
    'SCSS',
    'React Router',
    'Vite',
    'OpenDota API',
    'ООП',
    'Git',
    'Git Flow',
]

export default function About() {
    return (
        <Section
            title="О проекте"
            description="Dota Draft Analyzer"
        >
            <div className="space-y-8">
                <Card title="Цель проекта">
                    <Text variant="muted">
                        Создание информационно-аналитической
                        платформы для игроков Dota 2.

                        Проект предназначен для изучения
                        героев, предметов, статистики
                        и анализа составов команд.
                    </Text>
                </Card>

                <Card title="Архитектура приложения">
                    <Text variant="muted">
                        Приложение разрабатывается как SPA
                        с компонентной архитектурой React.

                        Игровые данные и бизнес-логика
                        будут вынесены в отдельные
                        модели и сервисы TypeScript.
                    </Text>
                </Card>

                <Card title="Анализ игровых составов">
                    <Text variant="muted">
                        Анализатор позволит сравнивать
                        составы Radiant и Dire,
                        изучать контрпики, синергию
                        союзных героев и статистику побед.
                    </Text>
                </Card>

                <Title level={3}>
                    Используемые технологии
                </Title>

                <div
                    className="
                        grid grid-cols-2 gap-4
                        md:grid-cols-3 lg:grid-cols-5
                    "
                >
                    {technologies.map(technology => (
                        <div
                            key={technology}
                            className="
                                rounded-lg border
                                border-dota-border
                                bg-dota-panel p-5
                                text-center font-semibold
                                text-dota-gold
                            "
                        >
                            {technology}
                        </div>
                    ))}
                </div>
            </div>
        </Section>
    )
}