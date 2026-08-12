import { openDB } from 'idb'
import { AppStyles, ResumeData } from './types.ts'
import { jsonrepair } from 'jsonrepair'

const DB_NAME = 'cv-maker'

abstract class SerDes<Parsed, Raw = Parsed> {
	abstract parse(x: Raw): Parsed
	abstract serialize(x: Parsed): Raw
}

class DataSerDes extends SerDes<ResumeData, string> {
	parse(x: string) {
		return ResumeData.parse(JSON.parse(jsonrepair(x)))
	}
	serialize(x: ResumeData) {
		// throw if invalid data is passed to serialize
		ResumeData.parse(x)
		return JSON.stringify(x)
	}
}

class PhotoSerDes extends SerDes<File> {
	parse(x: File) {
		return x
	}
	serialize(x: File) {
		return x
	}
}

class StylesSerDes extends SerDes<AppStyles, string> {
	parse(x: string) {
		return AppStyles.parse(JSON.parse(jsonrepair(x)))
	}
	serialize(x: AppStyles) {
		AppStyles.parse(x)
		return JSON.stringify(x)
	}
}

export const serDes = {
	data: new DataSerDes(),
	photo: new PhotoSerDes(),
	styles: new StylesSerDes(),
}

type KeyTypeMap = {
	[K in keyof typeof serDes]: ReturnType<(typeof serDes)[K]['parse']>
}

type Key = keyof typeof serDes

const dbPromise = openDB('cv-maker', 1, {
	upgrade(db) {
		db.createObjectStore(DB_NAME)
	},
})

export const db = {
	async get<K extends Key>(key: K): Promise<KeyTypeMap[K] | undefined> {
		const db = await dbPromise
		const x = await db.get(DB_NAME, key)
		if (x === undefined) return undefined
		return serDes[key].parse(x) as KeyTypeMap[K]
	},
	async set<K extends Key>(key: K, value: KeyTypeMap[K]): Promise<void> {
		const db = await dbPromise
		// deno-lint-ignore no-explicit-any
		const serializedValue = serDes[key].serialize(value as any)
		await db.put(DB_NAME, serializedValue, key)
	},
	async delete(key: Key) {
		const db = await dbPromise
		return db.delete(DB_NAME, key)
	},
}
