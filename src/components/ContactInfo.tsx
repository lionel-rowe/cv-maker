import { Icon } from './Icon.tsx'
import type { ContactInfoData } from '../types.ts'

type ContactInfoProps = { info: ContactInfoData }

export function ContactInfo({ info }: ContactInfoProps) {
	const {
		github,
		// weixin: { account: weixin },
		phone,
		email,
		// homepage,
	} = info

	//phone, email, wechat, github
	return (
		<div>
			{/*<div><I icon='globe' alt='Homepage' /> <a href={homepage}>{homepage}</a></div>*/}
			<div>
				<Icon icon='envelope' alt='Email' /> <a href={`mailto:${email}`}>{email}</a>
			</div>
			<div>
				<Icon icon='phone' alt='Phone' /> <a href={`tel:${phone.replace(/\s/g, '')}`}>{phone}</a>
			</div>
			{github
				? (
					<div>
						<Icon icon={['fab', 'github']} alt='GitHub' />{' '}
						<a href={`https://github.com/${github}`}>{github}</a>
					</div>
				)
				: null}
		</div>
	)
}
