import Image from '../Image/Image'

interface AvatarProps {
    src?: string
    name: string
    size?: number
}

export default function Avatar({
    src,
    name,
    size = 40,
}: AvatarProps) {
    const initials = name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map(word => word.charAt(0))
        .join('')
        .toUpperCase()

    return (
        <div
            className="
                flex shrink-0 items-center
                justify-center overflow-hidden
                rounded-full border
                border-dota-border bg-dota-panel
                font-bold text-dota-gold
            "
            style={{
                width: size,
                height: size,
            }}
            title={name}
        >
            {src ? (
                <Image
                    src={src}
                    alt={name}
                    className="h-full w-full"
                />
            ) : (
                initials || '?'
            )}
        </div>
    )
}