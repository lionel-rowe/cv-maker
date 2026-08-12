import type { CSSProperties } from 'react'

const a4 = [210, 297] as const
const scale = 3.5

export const pageDimensions: CSSProperties = {
	width: a4[0] * scale,
	height: a4[1] * scale,
}
