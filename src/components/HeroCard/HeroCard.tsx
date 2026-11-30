import { Link } from 'react-router'

import type { Hero } from '../../models/Hero'
import type { HeroAttribute } from '../../types/api.types'

import Image from '../Image/Image'

import styles from './HeroCard.module.scss'

interface HeroCardProps {
    hero: Hero
}

const colors: Record<HeroAttribute, string> = {
    str: 'text-red-400',
    agi: 'text-green-400',
    int: 'text-blue-400',
    all: 'text-purple-400',
}

export default function HeroCard({
    hero,
}: HeroCardProps) {
    return (
        <Link
            to={`/heroes/${hero.id}`}
            className={styles.card}
        >
            <div className={styles.imageContainer}>
                {hero.image && (
                    <Image
                        src={hero.image}
                        alt={hero.name}
                        className={styles.portrait}
                    />
                )}

                <h3
                    className="
                        absolute bottom-2 left-3
                        z-10 text-lg font-bold
                        text-white
                    "
                >
                    {hero.name}
                </h3>
            </div>

            <div className="space-y-2 p-3">
                <p
                    className={`
                        text-sm font-semibold
                        ${colors[hero.attribute] ?? ''}
                    `}
                >
                    {hero.getAttributeName()}
                </p>

                <p className="text-xs text-dota-muted">
                    {hero.attackType === 'Melee'
                        ? 'Ближний бой'
                        : hero.attackType === 'Ranged'
                            ? 'Дальний бой'
                            : hero.attackType}
                </p>

                <div className="flex flex-wrap gap-1">
                    {hero.roles.slice(0, 3).map(role => (
                        <span
                            key={role}
                            className="
                                rounded bg-white/5
                                px-2 py-1 text-[10px]
                                text-dota-muted
                            "
                        >
                            {role}
                        </span>
                    ))}
                </div>
            </div>
        </Link>
    )
}