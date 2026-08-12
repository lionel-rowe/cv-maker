export type DateLike = Date | string | null
export type DateRange = [start: DateLike, end: DateLike]

export type ExperienceRole = {
	jobTitle: string
	dates: (DateRange | string)[] | null
	responsibilities: string[]
}

type ExperienceCompanyMultipleRole = {
	companyName: string | null
	title?: string
	roles: [ExperienceRole, ExperienceRole, ...ExperienceRole[]]
}

type ExperienceCompanySingleRole = {
	companyName: string | null
	title?: undefined
	roles: [ExperienceRole]
}

export type ExperienceCompany = ExperienceCompanySingleRole | ExperienceCompanyMultipleRole

export type EducationItem = {
	qualification: string
	schoolName: string | null
	details: string[]
	dates: (DateRange | string)[] | null
	isDegree?: boolean
}

export type ContactInfoData = {
	phone: string
	email: string
	github: string | null
	linkedin: string | null
	homepage: string | null
}

export type ResumeData = {
	fullName: string
	tagline: string
	photo: string
	keywords: string[]
	hiddenText: string | null
	contactInfo: ContactInfoData
	experience: ExperienceCompany[]
	education: EducationItem[]
	misc: string[]
}
