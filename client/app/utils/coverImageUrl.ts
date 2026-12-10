import type { ApiImage } from '~/types/api'

export function coverImageUrl(images: ApiImage[], apiBase: string): string | null {
    const coverImage = images.find((image) => image.image_type === 'Cover')
    if (coverImage) {
        return `${apiBase}${coverImage.image_url}`
    }
    return null
}