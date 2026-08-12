type ListProps = { items?: string[] }

export function InlineList({ items }: ListProps) {
	if (!items || !items.length) return null

	return (
		<ul className='inline-list'>
			{items.map((x, i) => (
				<li key={i}>
					{i === 0 ? null : <span className='sr-only'>;</span>}
					{x}
				</li>
			))}
		</ul>
	)
}

export function BlockList({ items }: ListProps) {
	if (!items || !items.length) return null

	return (
		<ul className='block-list'>
			{items.map((li, idx) => <li key={idx}>{li}</li>)}
		</ul>
	)
}
