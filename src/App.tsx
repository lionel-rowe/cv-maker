import { useLayoutEffect } from 'react'
import './App.css'

import { data } from './data.ts'
import { init } from './init.ts'
import { pageDimensions } from './dimensions.ts'

import { Education } from './components/Education.tsx'
import { Experience } from './components/Experience.tsx'
import { ContactInfo } from './components/ContactInfo.tsx'
import { Misc } from './components/Misc.tsx'
import { Metadata } from './components/Metadata.tsx'
import { Photo } from './components/Photo.tsx'

import { library } from '@fortawesome/fontawesome-svg-core'
import { fab } from '@fortawesome/free-brands-svg-icons'
import { fas } from '@fortawesome/free-solid-svg-icons'

declare const process: { env: { PUBLIC_URL: string } }

library.add(fas, fab)

export function App() {
	useLayoutEffect(init, [])

	const { fullName, tagline, contactInfo, experience, education, misc } = data

	const photo = new URL(data.photo, new URL(process.env.PUBLIC_URL + '/', location.href)).href

	return (
		<div className='container'>
			<div className='page' style={pageDimensions} tabIndex={0}>
				<header className='header'>
					<div className='photo-info'>
						<Photo src={photo} alt={`${fullName}'s photo`} />
					</div>
					<div className='name-info'>
						<h1>{fullName}</h1>
						<p className='tagline'>{tagline}</p>
					</div>
					<div className='contact-info'>
						<ContactInfo info={contactInfo} />
					</div>
					<div className='hidden-text'>
						<Metadata {...data} />
					</div>
				</header>
				<div className='cols'>
					<Experience items={experience} />
					<Education items={education} />
					<Misc items={misc} />
				</div>
			</div>
		</div>
	)
}
