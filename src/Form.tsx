import { db } from './db.ts'
import { useEffect } from 'react'
import { serDes } from './db.ts'
import type { AppData } from './types.ts'

export function Form({
	data,
	setData,
}: {
	data: AppData
	setData: (data: AppData) => void
}) {
	useEffect(() => {
		const ac = new AbortController()
		const $photoInput = document.querySelector('input#photo-input' as 'input')!

		void (async () => {
			const [d, photo, styles] = await Promise.all([
				db.get('data'),
				db.get('photo'),
				db.get('styles'),
			])
			document.querySelector('textarea#data-input' as 'textarea')!.value = JSON.stringify(
				d ?? data.data,
				null,
				'\t',
			)
			if (d != null || photo != null || styles != null) {
				setData({
					...data,
					styles: styles ?? data.styles,
					data: d ?? data.data,
					photo: photo ?? data.photo,
				})
			}
			if (photo != null) {
				const dt = new DataTransfer()
				dt.items.add(photo)
				document.querySelector('input#photo-input' as 'input')!.files = dt.files
			}
		})()

		// React doesn't have a way to handle the `cancel` event on file inputs, so we have to do it manually
		$photoInput.addEventListener('cancel', () => {
			$photoInput.value = ''
			$photoInput.dispatchEvent(new Event('change', { bubbles: true }))
		}, { signal: ac.signal })

		return () => {
			ac.abort()
		}
	}, [])

	return (
		<div className='input-form'>
			<details open>
				<summary>Edit data</summary>
				<form>
					<div className='form-group'>
						<label htmlFor='photo-input'>Photo</label>
						<input
							id='photo-input'
							type='file'
							accept='image/*'
							onChange={(e) => {
								const [file] = e.target.files ?? []

								setData({ ...data, photo: file ?? null })

								console.log({ x: e.target.files, file })

								if (file != null) {
									void db.set('photo', file)
								} else {
									void db.delete('photo')
								}
							}}
						/>
					</div>
					<div className='form-group'>
						<label htmlFor='data-input'>Data</label>
						<textarea
							id='data-input'
							onChange={(e) => {
								try {
									const newData = serDes.data.parse(e.target.value)
									setData({ ...data, data: newData })
									void db.set('data', newData)
								} catch (error) {
									console.error('Error parsing input data:', error)
								}
							}}
						/>
					</div>
					<div className='form-group'>
						<label htmlFor='accent-color-input'>Accent colour</label>
						<input
							id='accent-color-input'
							type='color'
							value={data.styles.accentColor}
							onChange={(e) => {
								const styles = { ...data.styles, accentColor: e.target.value }
								setData({ ...data, styles })
								void db.set('styles', styles)
							}}
						/>
					</div>
					<div className='form-group'>
						<button
							type='reset'
							onClick={async (e) => {
								e.preventDefault()

								const confirmed = confirm(
									'Are you sure you want to restore defaults? This will delete all your current data.',
								)
								if (!confirmed) return

								await Promise.all([
									db.delete('data'),
									db.delete('photo'),
									db.delete('styles'),
								])
								location.reload()
							}}
						>
							Restore defaults
						</button>
					</div>
				</form>
			</details>
		</div>
	)
}
