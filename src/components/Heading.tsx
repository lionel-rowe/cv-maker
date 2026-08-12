import type { ReactNode } from 'react'

type HeadingProps = { children: ReactNode }

export function Heading({ children }: HeadingProps) {
	return (
		<div className='col1'>
			<h2 className='heading'>{children}</h2>
		</div>
	)
}
