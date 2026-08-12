import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import type { IconProp } from '@fortawesome/fontawesome-svg-core'

type IconProps = { icon: IconProp; alt: string }

export function Icon({ icon, alt }: IconProps) {
	return (
		<span className='i' aria-label={alt}>
			<FontAwesomeIcon icon={icon} />
		</span>
	)
}
