export function Photo({ src, alt }: { src: string; alt: string }) {
	return <img className='photo' src={src} alt={alt} />
}
