import { formatDateRanges } from '../utils.ts'
import { InlineList } from './List.tsx'
import type { ExperienceCompany } from '../types.ts'

export function CompanyGroup({ companyName, roles, title }: ExperienceCompany) {
	return (
		<div className='xp-item company-group margin-adjustable'>
			<div className='xp-item-inner'>
				<div className='xp-heading'>
					<div>
						<span className='qual-title'>
							<small className='more-triangle'>▼</small> {title ?? 'Multiple Roles'}
						</span>
						<span className='deemph'>{' @ '}</span>
						<span className='company-name'>{companyName}</span>
					</div>
				</div>
				<div className='roles'>
					{roles.map((role, idx) => (
						<div className='role-item' key={idx}>
							<div className='xp-heading'>
								<div>
									<span className='qual-title'>{role.jobTitle}</span>
								</div>
								<div className='dates'>
									<span className='date'>{formatDateRanges(role.dates)}</span>
								</div>
							</div>
							<div className='details'>
								<InlineList items={role.responsibilities} />
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	)
}
