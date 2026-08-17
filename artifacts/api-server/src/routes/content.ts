import { Router, type IRouter } from "express";
import { getPublicNews, getPublicNotices, getSchoolInfo } from "../lib/content";

const router: IRouter = Router();

router.get("/content", async (_req, res, next) => {
  try {
    const [schoolInfo, notices, news] = await Promise.all([
      getSchoolInfo(),
      getPublicNotices(),
      getPublicNews(),
    ]);
    res.json({ schoolInfo, notices, news });
  } catch (error) {
    next(error);
  }
});

export default router;