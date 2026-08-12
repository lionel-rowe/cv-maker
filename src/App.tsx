/// <reference types="@types/react" />
import { useEffect, useLayoutEffect, useState } from 'react'
import './App.css'

import { data as defaultData } from './data.ts'
import { adjustHeight } from './init.ts'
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
import { resolve } from './resolve.ts'
import type { AppData } from './types.ts'
import { Form } from './Form.tsx'

library.add(fas, fab)

const DEFAULT_PHOTO_SRC = resolve('placeholder.svg')

const DEFAULT_APP_DATA: AppData = {
	styles: {
		accentColor: '#f50057',
	},
	data: defaultData,
	photo: null,
}

export function App() {
	useLayoutEffect(adjustHeight, [])

	const [data, setData] = useState<AppData>(DEFAULT_APP_DATA)
	const [photoSrc, setPhotoSrc] = useState(() => DEFAULT_PHOTO_SRC)

	useEffect(() => {
		if (data.photo == null) {
			setPhotoSrc(DEFAULT_PHOTO_SRC)
			return
		}

		const objectUrl = URL.createObjectURL(data.photo)
		setPhotoSrc(objectUrl)

		return () => URL.revokeObjectURL(objectUrl)
	}, [data.photo])

	useEffect(() => {
		const title = `${data.data.fullName} · ${data.data.tagline} · CV`
		document.title = title
	}, [data.data.fullName, data.data.tagline])

	const { fullName, tagline, contactInfo, experience, education, misc } = data.data

	return (
		<div className='container'>
			<Form {...{ data, setData }} />

			<style>{`:root { --accent-color: ${data.styles.accentColor}; }`}</style>
			<div
				className='page'
				style={{
					// @ts-ignore CSS variables are not typed in TypeScript, so we have to ignore this error
					'--page-width': `${pageDimensions.width}px`,
					'--page-height': `${pageDimensions.height}px`,
				}}
				tabIndex={0}
			>
				<header className='header'>
					<div className='photo-info'>
						<Photo src={photoSrc} alt={`${fullName}'s photo`} />
					</div>
					<div className='name-info'>
						<h1>{fullName}</h1>
						<p className='tagline'>{tagline}</p>
					</div>
					<div className='contact-info'>
						<ContactInfo info={contactInfo} />
					</div>
					<div className='hidden-text'>
						<Metadata {...data.data} />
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
