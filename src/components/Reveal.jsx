import clsx from 'clsx'

/**
 * A plain wrapper. The old version hid content until an IntersectionObserver
 * fired; that made every section enter with the same fade-and-rise, and the
 * page invisible without JS. Content is never hidden now. The API is kept so
 * pages don't need to change.
 */
export function Reveal({ as: Tag = 'div', className, children }) {
  return <Tag className={clsx(className)}>{children}</Tag>
}
