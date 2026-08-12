import { data } from './data.ts'
import { pageDimensions } from './dimensions.ts'

export function init() {
	const title = `${data.fullName} · ${data.tagline} · CV`
	document.title = title
	adjustHeight()
}

function adjustHeight(): void {
	const CLASS_NAME = 'margin-adjustable'
	const PROPERTY = '--margin-adjustable-gap'

	const $page = document.querySelector('.page')

	if (!($page instanceof HTMLElement)) {
		throw new Error('Page element not found')
	}

	const targetHeight = Number(pageDimensions.height)
	$page.style.setProperty('--page-height', '0')

	const actualHeight = $page.scrollHeight // Math.max($page.scrollHeight, $page.offsetHeight);

	const currentGap = parseFloat(
		getComputedStyle(document.documentElement).getPropertyValue(PROPERTY),
	) || 0

	const $candidateElements = Array.from(
		document.getElementsByClassName(CLASS_NAME),
	)
	const $gapElements = $candidateElements.filter((el) => {
		// Exclude the first element in each group
		return el.parentElement?.firstChild !== el
	})

	const remainder = actualHeight - targetHeight
	const adjust = remainder / $gapElements.length
	const gap = Math.floor(currentGap - adjust)

	document.documentElement.style.setProperty(PROPERTY, `${gap}px`)

	$page.style.setProperty('--page-height', `${targetHeight}px`)
}
