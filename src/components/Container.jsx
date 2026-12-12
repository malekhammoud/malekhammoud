import { forwardRef } from 'react'
import clsx from 'clsx'

/**
 * The page's shell. Wide enough that photographs can be large; prose keeps its
 * own 68ch measure inside. Nothing draws outside it.
 */

export const Container = forwardRef(function Container(
  { className, children, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      className={clsx('mx-auto w-full max-w-shell px-5 sm:px-8', className)}
      {...props}
    >
      {children}
    </div>
  )
})
