import { formatDateRanges } from '../utils.ts'
import { resolve } from '../resolve.ts'
import { InlineList } from './List.tsx'
import type { DateRange } from '../types.ts'

type XpItemProps = {
	dates: (DateRange | string)[] | null
	details: string[]
	orgName: string | null
	title: string
	decoration?: string
}

export function XpItem(props: XpItemProps) {
	const { dates, details, orgName, title, decoration } = props

	return (
		<div className='xp-item margin-adjustable'>
			<div className='xp-item-inner'>
				<div className='xp-heading'>
					<div>
						<span className='qual-title'>
							{decoration == null ? null : (
								<div
									className='xp-item-decoration'
									style={{ maskImage: `url(${resolve(decoration)})` }}
								>
									{/* <img src={resolve(decoration)} alt='' /> */}
								</div>
							)}

							{title}
						</span>
						{orgName == null ? null : (
							<>
								<span className='deemph'>{' @ '}</span>
								<span className='company-name'>{orgName}</span>
							</>
						)}
					</div>
					<div className='dates'>
						<span className='date'>{formatDateRanges(dates)}</span>
					</div>
				</div>
				<div className='details'>
					<InlineList items={details} />
				</div>
			</div>
		</div>
	)
}
