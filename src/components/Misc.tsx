import { Fragment } from 'react'
import { BlockList } from './List.tsx'
import { Content } from './Content.tsx'
import { Heading } from './Heading.tsx'

type MiscProps = { items?: string[] }

export function Misc({ items = [] }: MiscProps) {
	return (
		<Fragment>
			<Heading>Etc</Heading>
			<Content className='last'>
				<BlockList items={items} />
			</Content>
		</Fragment>
	)
}
