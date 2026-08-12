import { Fragment as _ } from 'react'
import dedent from 'string-dedent'

type MetadataProps = { keywords: string[]; hiddenText: string }

export function Metadata(props: MetadataProps) {
	const { keywords, hiddenText } = props

	const text = `---\n\n${
		[
			`Keywords: ${keywords.join(', ')}`,
			hiddenText,
		].filter(Boolean).join('\n\n---\n\n')
	}\n\n---`

	return (
		<>
			<br />
			{'\n'}
			{text
				.trim()
				.split('\n')
				.map((x, i) =>
					i === 0 ? x : (
						<_ key={i}>
							<br />
							{`\n${x}`}
						</_>
					)
				)}
			<br />
			{'\n'}
		</>
	)
}
