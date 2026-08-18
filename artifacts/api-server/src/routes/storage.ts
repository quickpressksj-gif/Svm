import { Readable } from "node:stream";
import { Router, type IRouter, type Request, type Response } from "express";
import { ObjectNotFoundError, ObjectStorageService } from "../lib/objectStorage";
import { requireAdmin } from "../middlewares/adminAuth";

const router: IRouter = Router();
const storage = new ObjectStorageService();

router.post("/storage/uploads/request-url", requireAdmin, async (req: Request, res: Response) => {
  const { name, size, contentType } = req.body ?? {};
  if (typeof name !== "string" || typeof size !== "number" || typeof contentType !== "string") {
    res.status(400).json({ error: "Missing or invalid file details." });
    return;
  }
  if (!contentType.startsWith("image/") || size > 10 * 1024 * 1024) {
    res.status(400).json({ error: "Only images up to 10 MB are supported." });
    return;
  }
  try {
    const result = await storage.getObjectEntityUploadURL();
    res.json({ ...result, metadata: { name, size, contentType } });
  } catch (error) {
    req.log.error({ err: error }, "Unable to create upload URL");
    res.status(500).json({ error: "Unable to prepare the upload." });
  }
});

router.post("/storage/uploads/complete", requireAdmin, async (req: Request, res: Response) => {
  const objectPath = typeof req.body?.objectPath === "string" ? req.body.objectPath : "";
  if (!objectPath) {
    res.status(400).json({ error: "Missing object path." });
    return;
  }
  try {
    await storage.setPublic(objectPath);
    res.json({ objectPath });
  } catch (error) {
    req.log.error({ err: error }, "Unable to publish uploaded object");
    res.status(500).json({ error: "Unable to publish the uploaded image." });
  }
});

router.get("/storage/objects/*path", async (req: Request, res: Response) => {
  try {
    const raw = req.params.path;
    const path = `/objects/${Array.isArray(raw) ? raw.join("/") : raw}`;
    const response = await storage.downloadObject(await storage.getObjectEntityFile(path));
    response.headers.forEach((value, key) => res.setHeader(key, value));
    if (response.body) Readable.fromWeb(response.body as ReadableStream<Uint8Array>).pipe(res);
    else res.end();
  } catch (error) {
    if (error instanceof ObjectNotFoundError) {
      res.status(404).json({ error: "Object not found." });
      return;
    }
    req.log.error({ err: error }, "Unable to serve object");
    res.status(500).json({ error: "Unable to serve object." });
  }
});

export default router;