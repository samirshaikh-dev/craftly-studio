import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  orderBy,
  where,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { CaseStudy } from "@/types/work";

const COLLECTION = "caseStudies";

export async function getCaseStudies(
  status?: "draft" | "published"
): Promise<CaseStudy[]> {
  try {
    const colRef = collection(db, COLLECTION);
    const q = status
      ? query(colRef, where("status", "==", status), orderBy("order", "asc"))
      : query(colRef, orderBy("order", "asc"));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as CaseStudy));
  } catch (error) {
    console.warn("Case study ordered query failed, falling back to scan:", error);
    const snapshot = await getDocs(collection(db, COLLECTION));
    let items = snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as CaseStudy));
    if (status) {
      items = items.filter((item) => item.status === status);
    }
    return items.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  }
}

export async function getCaseStudyBySlug(slug: string): Promise<CaseStudy | null> {
  const q = query(collection(db, COLLECTION), where("slug", "==", slug));
  const snapshot = await getDocs(q);
  if (snapshot.empty) return null;
  const docSnap = snapshot.docs[0];
  return { id: docSnap.id, ...docSnap.data() } as CaseStudy;
}

export async function getCaseStudyById(id: string): Promise<CaseStudy | null> {
  const docSnap = await getDoc(doc(db, COLLECTION, id));
  if (!docSnap.exists()) return null;
  return { id: docSnap.id, ...docSnap.data() } as CaseStudy;
}
