
import { users } from "@/server/db/schema";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { j, publicProcedure } from "../jstack";
import bcrypt from "bcryptjs";

export const userRouter = j.router({
	signUp: publicProcedure
		.input(z.object({ email: z.string().email(), password: z.string().min(6) }))
		.mutation(async ({ ctx, c, input }) => {
			const { db } = ctx;
			const { email, password } = input;

			// Check if user already exists
			const [existing] = await db.select().from(users).where(eq(users.email, email));
					if (existing) {
						return c.json({ error: "User already exists" }, 400);
					}

					const passwordHash = await bcrypt.hash(password, 10);
					const [user] = await db
						.insert(users)
						.values({ email, passwordHash })
						.returning();

					if (!user) return c.json({ error: "User creation failed" }, 500);
					return c.superjson({ id: user.id, email: user.email });
		}),

	signIn: publicProcedure
		.input(z.object({ email: z.string().email(), password: z.string().min(6) }))
		.mutation(async ({ ctx, c, input }) => {
			const { db } = ctx;
			const { email, password } = input;

			const [user] = await db.select().from(users).where(eq(users.email, email));
					if (!user) {
						return c.json({ error: "Invalid credentials" }, 401);
					}

					const valid = await bcrypt.compare(password, user.passwordHash);
					if (!valid) {
						return c.json({ error: "Invalid credentials" }, 401);
					}

					// For demo: return user id/email. In production, return JWT or session cookie.
					return c.superjson({ id: user.id, email: user.email });
		}),
});
