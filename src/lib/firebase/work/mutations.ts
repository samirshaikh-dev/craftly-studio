import {
  collection,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { CaseStudyFormData } from "@/types/work";

const COLLECTION = "caseStudies";

export async function createCaseStudy(data: CaseStudyFormData): Promise<string> {
  const now = serverTimestamp();

  const docRef = await addDoc(collection(db, COLLECTION), {
    title: data.title,
    slug: data.slug,
    badge: data.badge,
    problem: data.problem,
    approach: data.approach,
    highlights: data.highlights,
    tags: data.tags,
    image: data.image || "",
    ctaHref: data.ctaHref || "/contact?service=website-development",
    status: data.status,
    featured: data.featured ?? false,
    order: data.order ?? 0,
    createdAt: now,
    updatedAt: now,
  });

  return docRef.id;
}

export async function updateCaseStudy(
  id: string,
  data: CaseStudyFormData
): Promise<void> {
  await updateDoc(doc(db, COLLECTION, id), {
    title: data.title,
    slug: data.slug,
    badge: data.badge,
    problem: data.problem,
    approach: data.approach,
    highlights: data.highlights,
    tags: data.tags,
    image: data.image || "",
    ctaHref: data.ctaHref || "/contact?service=website-development",
    status: data.status,
    featured: data.featured ?? false,
    order: data.order ?? 0,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteCaseStudy(id: string): Promise<void> {
  await deleteDoc(doc(db, COLLECTION, id));
}
