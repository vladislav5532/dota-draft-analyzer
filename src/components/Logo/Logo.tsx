import { Link } from 'react-router'

import Icon from '../Icon/Icon'

interface LogoProps {
    text?: string
    href?: string
}

export default function Logo({
    text = 'DOTA DRAFT',
    href = '/',
}: LogoProps) {
    return (
        <Link
            to={href}
            className="flex shrink-0 items-center gap-3"
        >
            <div
                className="
                    flex h-11 w-11
                    items-center justify-center
                    rounded-lg bg-dota-red
                    text-white shadow-lg
                "
            >
                <Icon
                    name="swords"
                    size={26}
                />
            </div>

            <div>
                <div
                    className="
                        text-xl font-black
                        tracking-widest text-white
                    "
                >
                    {text}
                </div>

                <div
                    className="
                        text-[10px] uppercase
                        tracking-[0.3em]
                        text-dota-muted
                    "
                >
                    Analyzer
                </div>
            </div>
        </Link>
    )
}