import type { DateLike, DateRange } from './types.ts'

const MAX_DATE_VALUE = Number(binarySearchByCondition((n) => !Number.isNaN(new Date(Number(n)).valueOf())))

export function formatDateRanges(ranges: (DateRange | string)[] | null): string {
	if (ranges == null || !ranges.length) return ''

	return ranges
		.toSorted((a_, b_) => {
			const [a, b] = [a_, b_].map(([start]) => hydrateDate(start).valueOf())

			return a - b
		})
		.map(
			(x) => {
				if (typeof x === 'string') {
					return formatDate(x)
				}

				const [start, end] = x

				return `${formatDate(start)} → ${formatDate(end)}`
			},
		)
		.join('; ')
}

function hydrateDate(date: DateLike): Date {
	if (date == null || date === 'Present') return new Date(MAX_DATE_VALUE)
	if (!date) throw new TypeError('Empty non-null date')

	date = new Date(date)

	if (Number.isNaN(date.valueOf())) {
		throw new TypeError('Invalid date')
	}

	return date
}

function formatDate(date: DateLike): string {
	if (typeof date === 'string' && /^\d{4}$/.test(date)) return date

	date = hydrateDate(date)

	if (isPresent(date)) return 'Present'

	if (Number.isNaN(date.valueOf())) {
		throw new TypeError('Invalid date')
	}

	return date.toLocaleString('en-GB', {
		year: 'numeric',
		month: 'short',
	})
}

function isPresent(date: Date) {
	return date.valueOf() === MAX_DATE_VALUE
}

/**
 * @param condition The condition to check for each number
 * @param dir The direction to search in (1 for positive, -1 for negative)
 * @returns The largest number for which the condition is true
 * @throws If the condition is not satisfied for any number
 */
function binarySearchByCondition(
	condition: (n: bigint) => boolean,
	dir: 1 | -1 = 1,
): bigint {
	const direction = BigInt(dir)
	const check = (n: bigint) => condition(n * direction)

	let low = 0n
	let high = 1n

	while (check(high)) {
		low = high
		high *= 2n
	}

	while (low + 1n < high) {
		const mid = (low + high) / 2n

		if (check(mid)) {
			low = mid
		} else {
			high = mid
		}
	}

	return low * direction
}
