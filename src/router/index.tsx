import { createBrowserRouter } from 'react-router'

import RootLayout from '../components/RootLayout/RootLayout'

import Home from '../pages/Home/Home'
import About from '../pages/About/About'
import Contacts from '../pages/Contacts/Contacts'
import NotFound from '../pages/NotFound/NotFound'

import Heroes from '../pages/Heroes/Heroes'
import HeroDetails from '../pages/HeroDetails/HeroDetails'

import Items from '../pages/Items/Items'
import ItemDetails from '../pages/ItemDetails/ItemDetails'

import Statistics from '../pages/Statistics/Statistics'
import DraftAnalyzer from '../pages/DraftAnalyzer/DraftAnalyzer'

const router = createBrowserRouter([
    {
        path: '/',
        element: <RootLayout />,

        children: [
            {
                index: true,
                element: <Home />,
            },
            {
                path: 'heroes',
                element: <Heroes />,
            },
            {
                path: 'heroes/:id',
                element: <HeroDetails />,
            },
            {
                path: 'items',
                element: <Items />,
            },
            {
                path: 'items/:id',
                element: <ItemDetails />,
            },
            {
                path: 'statistics',
                element: <Statistics />,
            },
            {
                path: 'draft',
                element: <DraftAnalyzer />,
            },
            {
                path: 'about',
                element: <About />,
            },
            {
                path: 'contacts',
                element: <Contacts />,
            },
            {
                path: '*',
                element: <NotFound />,
            },
        ],
    },
])

export default router