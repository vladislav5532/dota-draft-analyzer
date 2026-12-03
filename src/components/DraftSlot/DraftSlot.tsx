import type { Hero } from '../../models/Hero'

import type {
    TeamSide,
} from '../../types/statistics.types'

import Icon from '../Icon/Icon'
import Image from '../Image/Image'

import styles from './DraftSlot.module.scss'

interface DraftSlotProps {
    hero: Hero | null
    side: TeamSide
    index: number
    active?: boolean
    onSelect: () => void
    onRemove: () => void
}

export default function DraftSlot({
    hero,
    side,
    index,
    active = false,
    onSelect,
    onRemove,
}: DraftSlotProps) {
    return (
        <div
            className={`
                ${styles.slot}
                ${styles[side]}
                ${active ? styles.active : ''}
            `}
        >
            <button
                type="button"
                onClick={onSelect}
                aria-label={
                    hero
                        ? `Заменить ${hero.name}`
                        : `Выбрать героя ${index + 1}`
                }
                className="block w-full text-left"
            >
                {hero ? (
                    <>
                        {hero.image ? (
                            <Image
                                src={hero.image}
                                alt={hero.name}
                                className={styles.portrait}
                            />
                        ) : (
                            <div className={styles.empty}>
                                <Icon name="users" />
                            </div>
                        )}

                        <div className="truncate p-2 text-center text-xs font-bold">
                            {hero.name}
                        </div>
                    </>
                ) : (
                    <>
                        <div className={styles.empty}>
                            <Icon
                                name="plus"
                                size={30}
                                className={
                                    side === 'radiant'
                                        ? 'text-radiant'
                                        : 'text-dire'
                                }
                            />

                            <span className="text-xs">
                                Выбрать
                            </span>
                        </div>

                        <div className="p-2 text-center text-xs text-dota-muted">
                            Слот {index + 1}
                        </div>
                    </>
                )}
            </button>

            {hero && (
                <button
                    type="button"
                    onClick={onRemove}
                    aria-label={`Удалить ${hero.name}`}
                    className={styles.remove}
                >
                    <Icon
                        name="close"
                        size={16}
                    />
                </button>
            )}
        </div>
    )
}