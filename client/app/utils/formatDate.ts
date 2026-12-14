export function formatDate(date: string): string {
    const dateFormatter = new Intl.DateTimeFormat('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        timeZone: 'UTC',
    })
    return dateFormatter.format(new Date(date))
}