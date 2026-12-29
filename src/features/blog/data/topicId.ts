/**
 * The place in the article list that a topic link opens: /blog/#topic-odoo
 * A file of its own, because the browser needs it and list.ts reads files.
 */
export const topicId = (id: string) => `topic-${id}`
