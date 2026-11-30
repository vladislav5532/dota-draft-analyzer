import { Outlet } from 'react-router'

import Header from '../Header/Header'
import Footer from '../Footer/Footer'
import Main from '../Main/Main'

export default function RootLayout() {
    return (
        <div className="flex min-h-screen flex-col">
            <Header />

            <Main>
                <Outlet />
            </Main>

            <Footer />
        </div>
    )
}