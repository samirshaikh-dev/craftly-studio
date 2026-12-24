import { NextResponse } from "next/server";
import { getCaseStudies, getCaseStudyBySlug } from "@/lib/firebase/work/queries";
import { createCaseStudy } from "@/lib/firebase/work/mutations";
import { caseStudySchema } from "@/utils/validation";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const statusParam = searchParams.get("status");

    if (statusParam !== null && statusParam !== "draft" && statusParam !== "published") {
      return NextResponse.json(
        { error: "Invalid status filter. Use 'draft' or 'published'." },
        { status: 400 }
      );
    }

    const caseStudies = await getCaseStudies(statusParam ?? undefined);
    return NextResponse.json({
      success: true,
      caseStudies,
      count: caseStudies.length,
    });
  } catch (error: unknown) {
    console.error("Error fetching case studies:", error);
    return NextResponse.json(
      { error: "Failed to fetch case studies" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const validation = caseStudySchema.safeParse(body);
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
    const existingBySlug = await getCaseStudyBySlug(validation.data.slug);
    if (existingBySlug) {
      return NextResponse.json(
        { error: "A case study with this slug already exists" },
        { status: 409 }
      );
    }

    const id = await createCaseStudy(validation.data);
    return NextResponse.json(
      {
        success: true,
        id,
        slug: validation.data.slug,
        message: "Case study created successfully",
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    console.error("Error creating case study:", error);
    return NextResponse.json(
      { error: "Failed to create case study" },
      { status: 500 }
    );
  }
}
