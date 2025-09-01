import { j, publicProcedure } from "../jstack";

export const exampleRouter = j.router({
  hello: publicProcedure.get(({ c }) => {
    return c.json({ message: "hello from JStack!" });
  }),
});
