import { j, protectedProcedure } from "../jstack";

// TODO: Implement file upload logic (e.g., Vercel Blob, S3, etc.)

export const uploadRouter = j.router({
  uploadFile: protectedProcedure.post(async ({ c, ctx }) => {
    // Accepts { fileName, fileContent, fileType } in body
    // TODO: Handle file upload and return blob URL
    return c.json({ error: "Not implemented: uploadFile" }, 501);
  }),

  processFile: protectedProcedure.post(async ({ c, ctx }) => {
    // Accepts { blobUrl } in body
    // TODO: Fetch file, parse CSV, import data for ctx.userId
    return c.json({ error: "Not implemented: processFile" }, 501);
  }),
});
