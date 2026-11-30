import type { ImgHTMLAttributes } from 'react'

interface ImageProps
    extends ImgHTMLAttributes<HTMLImageElement> {
    src: string
    alt: string
}

export default function Image({
    src,
    alt,
    className = '',
    loading = 'lazy',
    ...props
}: ImageProps) {
    return (
        <img
            {...props}
            src={src}
            alt={alt}
            loading={loading}
            className={`object-cover ${className}`}
        />
    )
}