import { Fragment } from 'react'
import { Content } from './Content.tsx'
import { Heading } from './Heading.tsx'
import { XpItem } from './XpItem.tsx'
import type { EducationItem } from '../types.ts'

type EducationProps = { items?: EducationItem[] }

export function Education({ items = [] }: EducationProps) {
	return (
		<Fragment>
			<Heading>Education</Heading>
			<Content>
				{items.map((x, i) => {
					const { dates, details, schoolName, qualification, isDegree } = x

					const decoration = isDegree ? 'degree.svg' : undefined

					return (
						<XpItem
							key={i}
							dates={dates}
							details={details}
							orgName={schoolName}
							title={qualification}
							decoration={decoration}
						/>
					)
				})}
			</Content>
		</Fragment>
	)
}
