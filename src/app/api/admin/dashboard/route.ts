import { NextResponse } from "next/server";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { getBlogPosts } from "@/lib/firebase/blog/queries";
import { getLeads } from "@/lib/firebase/lead/queries";
import { createDashboardLeadSchema } from "@/utils/validation";

export const dynamic = "force-dynamic";

export async function GET() {
  const [leadsResult, postsResult] = await Promise.allSettled([
    getLeads(),
    getBlogPosts(),
  ]);

  const errors: Record<string, string> = {};
  let leads: Awaited<ReturnType<typeof getLeads>> = [];
  let posts: Awaited<ReturnType<typeof getBlogPosts>> = [];

  if (leadsResult.status === "fulfilled") {
    leads = leadsResult.value;
  } else {
    console.error("Dashboard API failed to load leads:", leadsResult.reason);
    errors.leads = "Failed to load inquiries";
  }

  if (postsResult.status === "fulfilled") {
    posts = postsResult.value;
  } else {
    console.error("Dashboard API failed to load blog posts:", postsResult.reason);
    errors.posts = "Failed to load blog posts";
  }

  const allFailed =
    leadsResult.status === "rejected" && postsResult.status === "rejected";

  if (allFailed) {
    return NextResponse.json(
      { error: "Failed to load dashboard data", details: errors },
      { status: 500 }
    );
  }

  return NextResponse.json({
    success: true,
    stats: {
      newLeads: leads.filter((l) => l.status === "new").length,
      totalInquiries: leads.length,
      blogPosts: posts.length,
      publishedPosts: posts.filter((p) => p.status === "published").length,
      draftPosts: posts.filter((p) => p.status === "draft").length,
    },
    recentInquiries: leads.slice(0, 5),
    ...(Object.keys(errors).length > 0 ? { partialErrors: errors } : {}),
  });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const validation = createDashboardLeadSchema.safeParse(body);
  if (!validation.success) {
    return NextResponse.json(
      {
        error: "Validation failed",
        details: validation.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  try {
    const now = serverTimestamp();
    const docRef = await addDoc(collection(db, "leads"), {
      name: validation.data.name,
      email: validation.data.email,
      phone: validation.data.phone || "",
      company: validation.data.company || "",
      projectType: validation.data.projectType || "",
      priorityLevel: validation.data.priorityLevel || "",
      budgetRange: validation.data.budgetRange || "",
      timeline: validation.data.timeline || "",
      message: validation.data.message,
      source: validation.data.source || "admin_dashboard",
      status: validation.data.status || "new",
      notes: validation.data.notes || "",
      createdAt: now,
      updatedAt: now,
    });

    return NextResponse.json(
      {
        success: true,
        id: docRef.id,
        message: "Inquiry created successfully",
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    console.error("Error creating dashboard inquiry:", error);
    return NextResponse.json(
      { error: "Failed to create inquiry" },
      { status: 500 }
    );
  }
}
