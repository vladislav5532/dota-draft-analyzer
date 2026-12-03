import {
    Outlet,
    ScrollRestoration,
    useNavigation,
} from 'react-router'

import Header from '../Header/Header'
import Footer from '../Footer/Footer'
import Main from '../Main/Main'

export default function RootLayout() {
    const navigation = useNavigation()

    const loading =
        navigation.state !== 'idle'

    return (
        <div className="flex min-h-screen flex-col">
            <a
                href="#main-content"
                className="
                    sr-only
                    focus:not-sr-only
                    focus:fixed focus:left-4
                    focus:top-4 focus:z-[100]
                    focus:rounded-lg
                    focus:bg-dota-red
                    focus:p-4 focus:text-white
                "
            >
                Перейти к содержимому
            </a>

            <Header />

            {loading && (
                <div
                    className="fixed left-0 right-0 top-0 z-[100] h-1 overflow-hidden bg-dota-border"
                    role="status"
                    aria-label="Загрузка страницы"
                >
                    <div className="h-full w-full animate-pulse bg-dota-red" />
                </div>
            )}

            <Main>
                <Outlet />
            </Main>

            <Footer />

            <ScrollRestoration />
        </div>
    )
}