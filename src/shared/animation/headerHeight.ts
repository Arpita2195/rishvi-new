/** Height of the sticky site header, which is where pinned sections stop */
export const headerHeight = () => document.querySelector<HTMLElement>('header')?.offsetHeight ?? 0
