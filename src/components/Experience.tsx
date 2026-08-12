import { Fragment } from 'react'
import { Content } from './Content.tsx'
import { Heading } from './Heading.tsx'
import { XpItem } from './XpItem.tsx'
import { CompanyGroup } from './CompanyGroup.tsx'
import type { ExperienceCompany } from '../types.ts'

type ExperienceProps = { items: ExperienceCompany[] }

export function Experience({ items }: ExperienceProps) {
	return (
		<Fragment>
			<Heading>Experience</Heading>
			<Content>
				{items.map((xp, idx) => {
					const { companyName, roles } = xp

					if (roles.length === 1) {
						const [{ dates, responsibilities, jobTitle }] = roles

						return (
							<XpItem
								key={idx}
								dates={dates}
								details={responsibilities}
								orgName={companyName ?? 'Self-employed'}
								title={jobTitle}
							/>
						)
					}

					return <CompanyGroup key={idx} {...xp} />
				})}
			</Content>
		</Fragment>
	)
}
