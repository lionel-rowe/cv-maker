declare const process: { env: { PUBLIC_URL: string } }
export function resolve(relativePath: string) {
	const { href } = new URL(relativePath, new URL(process.env.PUBLIC_URL + '/', location.href))
	return href
}
