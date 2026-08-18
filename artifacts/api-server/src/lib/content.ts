import { asc, desc, eq } from "drizzle-orm";
import {
  db,
  facultyTable,
  galleryTable,
  newsTable,
  noticesTable,
  pageContentTable,
  siteSettingsTable,
} from "@workspace/db";
import type { Faculty, GalleryItem, News, Notice, PageContent, SchoolInfo } from "@workspace/db";

const defaultSchoolInfo: SchoolInfo = {
  name: "श्री सूरज प्रसाद डागा सरस्वती विद्या मन्दिर इण्टर कॉलेज",
  nameEn: "Shri Suraj Prasad Daga Saraswati Vidya Mandir Inter College",
  shortName: "SSPD SVM Inter College",
  established: 1972,
  affiliation: "माध्यमिक शिक्षा परिषद उत्तर प्रदेश",
  affiliationEn: "UP Madhyamik Shiksha Parishad (UPMSP)",
  organization: "विद्या भारती अखिल भारतीय शिक्षण संस्थान",
  address: "Amanpur Marg, Kasganj, Uttar Pradesh - 207123",
  phone: ["+91-9412520368", "+91-9410061930"],
  email: "svm13kasganj@gmail.com",
  mapUrl:
    "https://maps.google.com/maps?q=Amanpur+Marg,+Kasganj,+Uttar+Pradesh+207123&output=embed",
  facebook: "https://facebook.com/",
  instagram: "https://instagram.com/",
  logoUrl: "/logo-vidya-bharati.png",
};

const defaultNotices = [
  "New Admissions Open for Session 2024-25 — Contact School Office",
  "Annual Sports Day — March 2024 — All Students Participate",
  "Board Exam Forms Submission Last Date — December 2024",
  "Scholarship Applications Open — Apply Online Now",
  "Parent-Teacher Meeting — Last Saturday of Every Month",
  "School will remain closed on account of Diwali — Oct 31–Nov 3",
];

const defaultNews = [
  {
    titleHi: "नई प्रवेश प्रक्रिया शुरू",
    titleEn: "New Admissions Open",
    date: "2024-04-01",
    description:
      "शैक्षणिक सत्र 2024-25 के लिए नई प्रवेश प्रक्रिया प्रारंभ हो गई है। इच्छुक छात्र विद्यालय कार्यालय में संपर्क करें।",
  },
  {
    titleHi: "छात्रवृत्ति आवेदन",
    titleEn: "Scholarship Form Online",
    date: "2024-03-15",
    description:
      "छात्रवृत्ति एवं प्रतिपूर्ति का फार्म ऑनलाइन करने हेतु विद्यार्थी विद्यालय की वेबसाइट पर जायें।",
  },
  {
    titleHi: "उत्तर पुस्तिका पुनर्मूल्यांकन",
    titleEn: "Re-evaluation Applications",
    date: "2024-02-10",
    description:
      "हाईस्कूल एवं इंटरमीडिएट की उत्तर पुस्तिकाओं की पुनः जांच हेतु ऑनलाइन आवेदन का लिंक उपलब्ध है।",
  },
  {
    titleHi: "वार्षिक खेलकूद प्रतियोगिता",
    titleEn: "Annual Sports Day",
    date: "2024-01-20",
    description:
      "विद्यालय की वार्षिक खेलकूद प्रतियोगिता का आयोजन मार्च माह में किया जाएगा। सभी छात्र भाग लें।",
  },
];

const defaultPages = [
  ["home", "School Home", "विद्यालय का होम पेज"],
  ["about", "About School", "विद्यालय के बारे में"],
  ["principal-message", "Principal Message", "प्रधानाचार्य संदेश"],
  ["academics", "Academics", "शैक्षणिक जानकारी"],
  ["facilities", "Facilities", "विद्यालय की सुविधाएं"],
  ["achievements", "Achievements", "उपलब्धियां"],
  ["admission-information", "Admission Information", "प्रवेश जानकारी"],
  ["settings", "Website Settings", "वेबसाइट सेटिंग्स"],
] as const;

let seedPromise: Promise<void> | undefined;

export function getDefaultSchoolInfo() {
  return defaultSchoolInfo;
}

export async function ensureContentSeeded() {
  if (!seedPromise) {
    seedPromise = (async () => {
      const existingSettings = await db
        .select({ id: siteSettingsTable.id })
        .from(siteSettingsTable)
        .where(eq(siteSettingsTable.key, "school_info"))
        .limit(1);
      if (existingSettings.length === 0) {
        await db.insert(siteSettingsTable).values({
          key: "school_info",
          value: defaultSchoolInfo,
        });
      }

      const existingNotices = await db
        .select({ id: noticesTable.id })
        .from(noticesTable)
        .limit(1);
      if (existingNotices.length === 0) {
        await db.insert(noticesTable).values(
          defaultNotices.map((text, sortOrder) => ({ text, sortOrder })),
        );
      }

      const existingNews = await db
        .select({ id: newsTable.id })
        .from(newsTable)
        .limit(1);
      if (existingNews.length === 0) {
        await db.insert(newsTable).values(defaultNews);
      }

      const existingPages = await db
        .select({ id: pageContentTable.id })
        .from(pageContentTable)
        .limit(1);
      if (existingPages.length === 0) {
        await db.insert(pageContentTable).values(
          defaultPages.map(([slug, title, titleHi]) => ({
            slug,
            title,
            titleHi,
            body: "",
            bodyHi: "",
          })),
        );
      }
    })().catch((error) => {
      seedPromise = undefined;
      throw error;
    });
  }
  return seedPromise;
}

export async function getSchoolInfo() {
  await ensureContentSeeded();
  const [setting] = await db
    .select({ value: siteSettingsTable.value })
    .from(siteSettingsTable)
    .where(eq(siteSettingsTable.key, "school_info"))
    .limit(1);
  return (setting?.value as unknown as SchoolInfo) ?? defaultSchoolInfo;
}

export async function getPublicNotices() {
  await ensureContentSeeded();
  return db
    .select()
    .from(noticesTable)
    .where(eq(noticesTable.enabled, true))
    .orderBy(asc(noticesTable.sortOrder), desc(noticesTable.updatedAt));
}

export async function getPublicNews() {
  await ensureContentSeeded();
  return db
    .select()
    .from(newsTable)
    .where(eq(newsTable.published, true))
    .orderBy(desc(newsTable.date), desc(newsTable.updatedAt));
}

export async function getPublicFaculty() {
  await ensureContentSeeded();
  return db
    .select()
    .from(facultyTable)
    .where(eq(facultyTable.published, true))
    .orderBy(asc(facultyTable.sortOrder), asc(facultyTable.name));
}

export async function getPublicGallery() {
  await ensureContentSeeded();
  return db
    .select()
    .from(galleryTable)
    .where(eq(galleryTable.published, true))
    .orderBy(asc(galleryTable.sortOrder), desc(galleryTable.updatedAt));
}

export async function getPublicPages() {
  await ensureContentSeeded();
  return db
    .select()
    .from(pageContentTable)
    .where(eq(pageContentTable.published, true));
}

export async function getAdminContent(): Promise<{
  schoolInfo: SchoolInfo;
  notices: Notice[];
  news: News[];
  faculty: Faculty[];
  gallery: GalleryItem[];
  pages: PageContent[];
}> {
  await ensureContentSeeded();
  const [schoolInfo, notices, news, faculty, gallery, pages] = await Promise.all([
    getSchoolInfo(),
    db.select().from(noticesTable).orderBy(asc(noticesTable.sortOrder), desc(noticesTable.updatedAt)),
    db.select().from(newsTable).orderBy(desc(newsTable.date), desc(newsTable.updatedAt)),
    db.select().from(facultyTable).orderBy(asc(facultyTable.category), asc(facultyTable.sortOrder), asc(facultyTable.name)),
    db.select().from(galleryTable).orderBy(asc(galleryTable.sortOrder), desc(galleryTable.updatedAt)),
    db.select().from(pageContentTable).orderBy(asc(pageContentTable.slug)),
  ]);
  return { schoolInfo, notices, news, faculty, gallery, pages };
}