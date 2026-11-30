import {
    Swords,
    Shield,
    Users,
    ShoppingBag,
    ChartNoAxesCombined,
    House,
    Info,
    Mail,
    GitFork,
    Menu,
    X,
    Search,
    Plus,
    Trash2,
    ArrowRight,
    Trophy,
    CircleAlert,
    Zap,
    Heart,
    BookOpen,
} from 'lucide-react'

const icons = {
    swords: Swords,
    shield: Shield,
    users: Users,
    items: ShoppingBag,
    statistics: ChartNoAxesCombined,
    home: House,
    info: Info,
    mail: Mail,
    github: GitFork,
    menu: Menu,
    close: X,
    search: Search,
    plus: Plus,
    trash: Trash2,
    arrow: ArrowRight,
    trophy: Trophy,
    alert: CircleAlert,
    energy: Zap,
    health: Heart,
    book: BookOpen,
}

export type IconName = keyof typeof icons

interface IconProps {
    name: IconName
    size?: number
    className?: string
}

export default function Icon({
    name,
    size = 20,
    className = '',
}: IconProps) {
    const IconComponent = icons[name]

    return (
        <IconComponent
            size={size}
            className={className}
            aria-hidden="true"
        />
    )
}