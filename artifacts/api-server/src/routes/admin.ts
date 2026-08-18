import { Router, type IRouter } from "express";
import {
  db,
  enquiriesTable,
  facultyTable,
  galleryTable,
  newsTable,
  noticesTable,
  pageContentTable,
  siteSettingsTable,
} from "@workspace/db";
import { and, desc, eq } from "drizzle-orm";
import {
  adminSchoolInfoSchema,
  insertEnquirySchema,
  insertFacultySchema,
  insertGallerySchema,
  insertNewsSchema,
  insertNoticeSchema,
  insertPageContentSchema,
} from "@workspace/db";
import { getAdminContent } from "../lib/content";
import {
  clearAdminSession,
  requireAdmin,
  setAdminSession,
  isAdminPasswordValid,
  isValidAdminSession,
} from "../middlewares/adminAuth";

const router: IRouter = Router();

function parseId(value: string) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

router.post("/admin/login", (req, res) => {
  const password = typeof req.body?.password === "string" ? req.body.password : "";
  if (!password || !isAdminPasswordValid(password)) {
    res.status(401).json({ error: "Invalid admin password." });
    return;
  }
  setAdminSession(res);
  res.json({ authenticated: true });
});

router.post("/admin/logout", (req, res) => {
  clearAdminSession(res);
  res.json({ authenticated: false });
});

router.get("/admin/session", (req, res) => {
  const cookie = req.cookies?.sspd_admin_session;
  res.json({ authenticated: isValidAdminSession(cookie) });
});

router.post("/enquiries", async (req, res, next) => {
  try {
    const parsed = insertEnquirySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Please complete the enquiry details.", details: parsed.error.flatten() });
      return;
    }
    const [enquiry] = await db.insert(enquiriesTable).values(parsed.data).returning();
    res.status(201).json({ enquiry });
  } catch (error) {
    next(error);
  }
});

router.use("/admin", requireAdmin);

router.get("/admin/content", async (_req, res, next) => {
  try {
    res.json(await getAdminContent());
  } catch (error) {
    next(error);
  }
});

router.put("/admin/school-info", async (req, res, next) => {
  try {
    const parsed = adminSchoolInfoSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Please check all school details.", details: parsed.error.flatten() });
      return;
    }
    await db
      .update(siteSettingsTable)
      .set({ value: parsed.data, updatedAt: new Date() })
      .where(eq(siteSettingsTable.key, "school_info"));
    res.json({ schoolInfo: parsed.data });
  } catch (error) {
    next(error);
  }
});

router.post("/admin/notices", async (req, res, next) => {
  try {
    const parsed = insertNoticeSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Notice text is required.", details: parsed.error.flatten() });
      return;
    }
    const [notice] = await db.insert(noticesTable).values(parsed.data).returning();
    res.status(201).json({ notice });
  } catch (error) {
    next(error);
  }
});

router.put("/admin/notices/:id", async (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    if (!id) {
      res.status(400).json({ error: "Invalid notice id." });
      return;
    }
    const parsed = insertNoticeSchema.partial().safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Please check the notice details.", details: parsed.error.flatten() });
      return;
    }
    const [notice] = await db
      .update(noticesTable)
      .set({ ...parsed.data, updatedAt: new Date() })
      .where(eq(noticesTable.id, id))
      .returning();
    if (!notice) {
      res.status(404).json({ error: "Notice not found." });
      return;
    }
    res.json({ notice });
  } catch (error) {
    next(error);
  }
});

router.delete("/admin/notices/:id", async (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    if (!id) {
      res.status(400).json({ error: "Invalid notice id." });
      return;
    }
    await db.delete(noticesTable).where(eq(noticesTable.id, id));
    res.status(204).end();
  } catch (error) {
    next(error);
  }
});

router.post("/admin/news", async (req, res, next) => {
  try {
    const parsed = insertNewsSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Please complete all news details.", details: parsed.error.flatten() });
      return;
    }
    const [news] = await db.insert(newsTable).values(parsed.data).returning();
    res.status(201).json({ news });
  } catch (error) {
    next(error);
  }
});

router.put("/admin/news/:id", async (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    if (!id) {
      res.status(400).json({ error: "Invalid news id." });
      return;
    }
    const parsed = insertNewsSchema.partial().safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Please check all news details.", details: parsed.error.flatten() });
      return;
    }
    const [news] = await db
      .update(newsTable)
      .set({ ...parsed.data, updatedAt: new Date() })
      .where(eq(newsTable.id, id))
      .returning();
    if (!news) {
      res.status(404).json({ error: "News item not found." });
      return;
    }
    res.json({ news });
  } catch (error) {
    next(error);
  }
});

router.delete("/admin/news/:id", async (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    if (!id) {
      res.status(400).json({ error: "Invalid news id." });
      return;
    }
    await db.delete(newsTable).where(eq(newsTable.id, id));
    res.status(204).end();
  } catch (error) {
    next(error);
  }
});

router.post("/admin/faculty", async (req, res, next) => {
  try {
    const parsed = insertFacultySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Please complete all faculty details.", details: parsed.error.flatten() });
      return;
    }
    const [faculty] = await db.insert(facultyTable).values(parsed.data).returning();
    res.status(201).json({ faculty });
  } catch (error) {
    next(error);
  }
});

router.put("/admin/faculty/:id", async (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    if (!id) {
      res.status(400).json({ error: "Invalid faculty id." });
      return;
    }
    const parsed = insertFacultySchema.partial().safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Please check the faculty details.", details: parsed.error.flatten() });
      return;
    }
    const [faculty] = await db
      .update(facultyTable)
      .set({ ...parsed.data, updatedAt: new Date() })
      .where(eq(facultyTable.id, id))
      .returning();
    if (!faculty) {
      res.status(404).json({ error: "Faculty member not found." });
      return;
    }
    res.json({ faculty });
  } catch (error) {
    next(error);
  }
});

router.delete("/admin/faculty/:id", async (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    if (!id) {
      res.status(400).json({ error: "Invalid faculty id." });
      return;
    }
    await db.delete(facultyTable).where(eq(facultyTable.id, id));
    res.status(204).end();
  } catch (error) {
    next(error);
  }
});

router.post("/admin/gallery", async (req, res, next) => {
  try {
    const parsed = insertGallerySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Please add a gallery image.", details: parsed.error.flatten() });
      return;
    }
    const [gallery] = await db.insert(galleryTable).values(parsed.data).returning();
    res.status(201).json({ gallery });
  } catch (error) {
    next(error);
  }
});

router.put("/admin/gallery/:id", async (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    if (!id) {
      res.status(400).json({ error: "Invalid gallery image id." });
      return;
    }
    const parsed = insertGallerySchema.partial().safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Please check the gallery details.", details: parsed.error.flatten() });
      return;
    }
    const [gallery] = await db
      .update(galleryTable)
      .set({ ...parsed.data, updatedAt: new Date() })
      .where(eq(galleryTable.id, id))
      .returning();
    if (!gallery) {
      res.status(404).json({ error: "Gallery image not found." });
      return;
    }
    res.json({ gallery });
  } catch (error) {
    next(error);
  }
});

router.delete("/admin/gallery/:id", async (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    if (!id) {
      res.status(400).json({ error: "Invalid gallery image id." });
      return;
    }
    await db.delete(galleryTable).where(eq(galleryTable.id, id));
    res.status(204).end();
  } catch (error) {
    next(error);
  }
});

router.put("/admin/pages/:slug", async (req, res, next) => {
  try {
    const parsed = insertPageContentSchema.omit({ slug: true }).partial().safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Please check the page content.", details: parsed.error.flatten() });
      return;
    }
    const [page] = await db
      .update(pageContentTable)
      .set({ ...parsed.data, updatedAt: new Date() })
      .where(eq(pageContentTable.slug, req.params.slug))
      .returning();
    if (!page) {
      res.status(404).json({ error: "Page content not found." });
      return;
    }
    res.json({ page });
  } catch (error) {
    next(error);
  }
});

router.get("/admin/enquiries", async (_req, res, next) => {
  try {
    const enquiries = await db.select().from(enquiriesTable).orderBy(desc(enquiriesTable.createdAt));
    res.json({ enquiries });
  } catch (error) {
    next(error);
  }
});

router.put("/admin/enquiries/:id", async (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    const status = typeof req.body?.status === "string" ? req.body.status : "";
    if (!id || !["new", "in-progress", "resolved"].includes(status)) {
      res.status(400).json({ error: "Invalid enquiry update." });
      return;
    }
    const [enquiry] = await db.update(enquiriesTable).set({ status }).where(eq(enquiriesTable.id, id)).returning();
    if (!enquiry) {
      res.status(404).json({ error: "Enquiry not found." });
      return;
    }
    res.json({ enquiry });
  } catch (error) {
    next(error);
  }
});

export default router;