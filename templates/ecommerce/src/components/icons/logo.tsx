import clsx from 'clsx'
import React from 'react'

export function LogoIcon(props: React.ComponentProps<'svg'>) {
  return (
    <svg
      aria-label="Canteiro logo"
      fill="none"
      stroke="currentColor"
      strokeLinecap="square"
      strokeWidth={2.5}
      viewBox="0 0 24 28"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
      className={clsx('h-4 w-4 text-black dark:text-white', props.className)}
    >
      <path d="M4 2v24M20 2v24M2 9h20M2 18h20M4 18 20 9" />
    </svg>
  )
}
