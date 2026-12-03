import type {
    AttributeDto,
    DataValue,
} from '../types/api.types'

export function formatText(value?: string): string {
    if (!value) {
        return ''
    }

    return value
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<\/p>/gi, '\n')
        .replace(/<[^>]*>/g, '')
        .replace(/&nbsp;/g, ' ')
        .replace(/&amp;/g, '&')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .trim()
}

export function formatValue(
    value: DataValue | null | undefined,
): string {
    if (
        value === undefined
        || value === null
        || value === false
        || value === ''
    ) {
        return '—'
    }

    if (Array.isArray(value)) {
        return value.join(' / ')
    }

    return String(value)
}

export function formatAttribute(
    attribute: AttributeDto,
): string {
    if (attribute.display) {
        return formatText(attribute.display)
    }

    return formatText(
        [
            attribute.header || attribute.key || '',
            formatValue(attribute.value),
            attribute.footer || '',
        ].join(' '),
    )
}