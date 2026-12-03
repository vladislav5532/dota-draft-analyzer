import { createBrowserRouter } from 'react-router'

import RootLayout from '../components/RootLayout/RootLayout'
import RouteError from '../components/RouteError/RouteError'
import Home from '../pages/Home/Home'

function LoadingPage() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-5">
            <div className="
                h-12 w-12 animate-spin rounded-full
                border-4 border-dota-border
                border-t-dota-red
            " />

            <p className="text-dota-muted" role="status">
                Загрузка страницы...
            </p>
        </div>
    )
}

const router = createBrowserRouter([
    {
        path: '/',
        element: <RootLayout />,
        HydrateFallback: LoadingPage,
        errorElement: <RouteError />,

        children: [
            {
                index: true,
                element: <Home />,
            },
            {
                path: 'heroes',
                lazy: async () => ({
                    Component: (
                        await import('../pages/Heroes/Heroes')
                    ).default,
                }),
            },
            {
                path: 'heroes/:id',
                lazy: async () => {
                    const module = await import(
                        '../pages/HeroDetails/HeroDetails'
                    )

                    return {
                        Component: module.default,
                        loader: module.loader,
                    }
                },
            },
            {
                path: 'items',
                lazy: async () => ({
                    Component: (
                        await import('../pages/Items/Items')
                    ).default,
                }),
            },
            {
                path: 'items/:id',
                lazy: async () => ({
                    Component: (
                        await import('../pages/ItemDetails/ItemDetails')
                    ).default,
                }),
            },
            {
                path: 'statistics',
                lazy: async () => ({
                    Component: (
                        await import('../pages/Statistics/Statistics')
                    ).default,
                }),
            },
            {
                path: 'draft',
                lazy: async () => ({
                    Component: (
                        await import('../pages/DraftAnalyzer/DraftAnalyzer')
                    ).default,
                }),
            },
            {
                path: 'about',
                lazy: async () => ({
                    Component: (
                        await import('../pages/About/About')
                    ).default,
                }),
            },
            {
                path: 'contacts',
                lazy: async () => ({
                    Component: (
                        await import('../pages/Contacts/Contacts')
                    ).default,
                }),
            },
            {
                path: '*',
                lazy: async () => ({
                    Component: (
                        await import('../pages/NotFound/NotFound')
                    ).default,
                }),
            },
        ],
    },
])

export default router