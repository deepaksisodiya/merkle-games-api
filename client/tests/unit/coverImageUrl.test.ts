import { describe, it, expect } from 'vitest'
import { coverImageUrl } from '../../app/utils/coverImageUrl'
import type { ApiImage } from '../../app/types/api'

describe('coverImageUrl', () => {
    const apiBase = 'https://api.example.com'

    it('return the full URL for the cover image if present', () => {
        const images: ApiImage[] = [
            { id: 1, image_url: '/images/cover.jpg', image_type: 'Cover' },
            { id: 2, image_url: '/images/screenshot.jpg', image_type: 'Screenshot' }
        ]
        const result = coverImageUrl(images, apiBase)
        expect(result).toBe('https://api.example.com/images/cover.jpg')
    })

    it('returns null when no cover image is there', () => {
        const images: ApiImage[] = [
            { id: 1, image_url: '/images/screenshot.jpg', image_type: 'Screenshot' }
        ]
        const result = coverImageUrl(images, apiBase)
        expect(result).toBeNull();
    });
});