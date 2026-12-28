const format = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' })

/** 2026-01-27 as "January 27, 2026". */
export const formatDate = (date: string): string => format.format(new Date(date))
