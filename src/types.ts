import { z } from 'zod'

export const DateLike = z.union([z.date(), z.string(), z.null()])
export type DateLike = z.infer<typeof DateLike>

export const DateRange = z.tuple([DateLike, DateLike])
export type DateRange = z.infer<typeof DateRange>

export const ExperienceRole = z.object({
	jobTitle: z.string(),
	dates: z.array(z.union([DateRange, z.string()])).nullable(),
	responsibilities: z.array(z.string()),
})
export type ExperienceRole = z.infer<typeof ExperienceRole>

const ExperienceCompanyMultipleRole = z.object({
	companyName: z.string().nullish(),
	title: z.string().optional(),
	roles: z.tuple([ExperienceRole, ExperienceRole]).rest(ExperienceRole),
})
type ExperienceCompanyMultipleRole = z.infer<typeof ExperienceCompanyMultipleRole>

const ExperienceCompanySingleRole = z.object({
	companyName: z.string().nullish(),
	title: z.undefined().optional(),
	roles: z.tuple([ExperienceRole]),
})
type ExperienceCompanySingleRole = z.infer<typeof ExperienceCompanySingleRole>

export const ExperienceCompany = z.union([
	ExperienceCompanySingleRole,
	ExperienceCompanyMultipleRole,
])
export type ExperienceCompany = z.infer<typeof ExperienceCompany>

export const EducationItem = z.object({
	qualification: z.string(),
	schoolName: z.string().nullable(),
	details: z.array(z.string()),
	dates: z.array(z.union([DateRange, z.string()])).nullable(),
	isDegree: z.boolean().optional(),
})
export type EducationItem = z.infer<typeof EducationItem>

export const ContactInfoData = z.object({
	phone: z.string(),
	email: z.string(),
	github: z.string().nullish(),
	linkedin: z.string().nullish(),
	homepage: z.string().nullish(),
})
export type ContactInfoData = z.infer<typeof ContactInfoData>

export const ResumeData = z.object({
	fullName: z.string(),
	tagline: z.string(),
	keywords: z.array(z.string()),
	hiddenText: z.string().nullish(),
	contactInfo: ContactInfoData,
	experience: z.array(ExperienceCompany),
	education: z.array(EducationItem),
	misc: z.array(z.string()),
})
export type ResumeData = z.infer<typeof ResumeData>

export const AppStyles = z.object({
	accentColor: z.string(),
})
export type AppStyles = z.infer<typeof AppStyles>

export type AppData = {
	styles: AppStyles
	data: ResumeData
	photo: File | null
}
