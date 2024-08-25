import type { TypeOf } from 'zod';
import { z } from 'zod';

const zodEnv = z.object({
	DISCORD_TOKEN: z.string(),
	APPLICATION_ID: z.string(),
	DATABASE_URL: z.string(),
});

declare global {
	namespace NodeJS {
		interface ProcessEnv extends TypeOf<typeof zodEnv> {}
	}
}

try {
	zodEnv.parse(Bun.env);
} catch (error) {
	if (error instanceof z.ZodError) {
		const { fieldErrors } = error.flatten();
		const errorMessage = Object.entries(fieldErrors)
			.map(([field, errors]) => (errors ? `${field}: ${errors.join(', ')}` : field))
			.join('\n  ');
		throw new Error(`Missing environment variables:\n  ${errorMessage}`);
	}
}
