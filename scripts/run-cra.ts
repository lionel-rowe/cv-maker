import { parse } from '@std/jsonc'

type DenoConfig = {
	name?: string
	version?: string
	private?: boolean
	imports?: Record<string, string>
	cra?: {
		eslintConfig?: unknown
		browserslist?: unknown
	}
}

function parseNpmSpecifier(specifier: string): { name: string; version: string } | null {
	if (!specifier.startsWith('npm:')) return null
	const body = specifier.slice(4)
	const atIndex = body.lastIndexOf('@')
	if (atIndex <= 0) return null
	const name = body.slice(0, atIndex)
	const versionAndPath = body.slice(atIndex + 1)
	const version = versionAndPath.split('/')[0]
	if (!name || !version) return null
	return { name, version }
}

function createPackageJson(config: DenoConfig): Record<string, unknown> {
	const dependencies: Record<string, string> = {}
	for (const value of Object.values(config.imports ?? {})) {
		const parsed = parseNpmSpecifier(value)
		if (!parsed) continue
		dependencies[parsed.name] = parsed.version
	}

	return {
		name: config.name ?? 'app',
		version: config.version ?? '0.0.0',
		private: config.private ?? true,
		dependencies,
		eslintConfig: config.cra?.eslintConfig,
		browserslist: config.cra?.browserslist,
	}
}

async function main() {
	const command = Deno.args[0]
	if (!command) {
		console.error('Usage: deno run -A temp/run-cra.ts <start|build|test|eject> [...args]')
		Deno.exit(1)
	}

	const denoConfigText = await Deno.readTextFile('deno.jsonc')
	const denoConfig = parse(denoConfigText) as DenoConfig

	const packageJsonPath = 'package.json'
	const packageJsonExists = await Deno.stat(packageJsonPath).then(
		() => true,
		() => false,
	)

	let createdPackageJson = false
	if (!packageJsonExists) {
		const packageJson = createPackageJson(denoConfig)
		await Deno.writeTextFile(packageJsonPath, `${JSON.stringify(packageJson, null, 2)}\n`)
		createdPackageJson = true
	}

	let exitCode = 0

	try {
		const env = {
			...Deno.env.toObject(),
			DISABLE_ESLINT_PLUGIN: 'true',
		}

		const proc = new Deno.Command(Deno.execPath(), {
			args: ['run', '-A', 'npm:react-scripts@5.0.1', command, ...Deno.args.slice(1)],
			stdin: 'inherit',
			stdout: 'inherit',
			stderr: 'inherit',
			env,
		}).spawn()
		const status = await proc.status
		exitCode = status.code
	} finally {
		if (createdPackageJson) {
			await Deno.remove(packageJsonPath)
		}
	}

	Deno.exit(exitCode)
}

await main()
