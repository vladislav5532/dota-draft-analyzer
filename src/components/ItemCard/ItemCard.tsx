import { Link } from 'react-router'

import type { Item } from '../../models/Item'

import Image from '../Image/Image'
import { formatText } from '../../utils/formatData'

import styles from './ItemCard.module.scss'

interface ItemCardProps {
    item: Item
}

export default function ItemCard({
    item,
}: ItemCardProps) {
    return (
        <Link
            to={`/items/${encodeURIComponent(item.id)}`}
            className={styles.card}
        >
            <div
                className="
                    overflow-hidden
                    bg-dota-bg p-3
                "
            >
                {item.image ? (
                    <Image
                        src={item.image}
                        alt={item.name}
                        className={styles.picture}
                    />
                ) : (
                    <div
                        className="
                            flex aspect-[4/3]
                            items-center justify-center
                            text-sm text-dota-muted
                        "
                    >
                        Нет изображения
                    </div>
                )}
            </div>

            <div className="space-y-2 p-3">
                <h3
                    className="
                        text-sm font-bold
                        text-white
                    "
                >
                    {item.name}
                </h3>

                <p className="text-sm font-bold text-dota-gold">
                    {item.getCost() === null
                        ? 'Цена не указана'
                        : `${item.getCost()} Gold`}
                </p>

                <p className="text-xs text-dota-muted">
                    {item.getCategory()}
                </p>

                <p
                    className="
                        line-clamp-2
                        text-xs text-dota-muted
                    "
                >
                    {formatText(item.getDescription())}
                </p>
            </div>
        </Link>
    )
}