import type { ReactNode } from 'react'

type ContentProps = { children: ReactNode; className?: string }

export function Content({ children, className }: ContentProps) {
	return (
		<div className={['col2', className].filter(Boolean).join(' ')}>
			<div className='content'>{children}</div>
		</div>
	)
}
