import { Router, type IRouter } from "express";
import {
  getPublicFaculty,
  getPublicGallery,
  getPublicNews,
  getPublicNotices,
  getPublicPages,
  getSchoolInfo,
} from "../lib/content";

const router: IRouter = Router();

router.get("/content", async (_req, res, next) => {
  try {
    const [schoolInfo, notices, news, faculty, gallery, pages] = await Promise.all([
      getSchoolInfo(),
      getPublicNotices(),
      getPublicNews(),
      getPublicFaculty(),
      getPublicGallery(),
      getPublicPages(),
    ]);
    res.json({ schoolInfo, notices, news, faculty, gallery, pages });
  } catch (error) {
    next(error);
  }
});

export default router;