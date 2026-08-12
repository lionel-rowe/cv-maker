import { formatDateRanges } from '../utils.ts'
import { InlineList } from './List.tsx'
import type { DateRange } from '../types.ts'

type XpItemProps = {
	dates: DateRange[]
	details: string[]
	orgName: string
	title: string
}

export function XpItem(props: XpItemProps) {
	const { dates, details, orgName, title } = props

	return (
		<div className='xp-item margin-adjustable'>
			<div className='xp-heading'>
				<div>
					<span className='qual-title'>{title}</span>
					<span className='deemph'>{' @ '}</span>
					<span className='company-name'>{orgName}</span>
				</div>
				<div className='dates'>
					<span className='date'>{formatDateRanges(dates)}</span>
				</div>
			</div>
			<div className='details'>
				<InlineList items={details} />
			</div>
		</div>
	)
}
