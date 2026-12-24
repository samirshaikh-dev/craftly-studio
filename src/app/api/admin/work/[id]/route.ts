import { NextResponse } from "next/server";
import { getCaseStudyById, getCaseStudyBySlug } from "@/lib/firebase/work/queries";
import { updateCaseStudy, deleteCaseStudy } from "@/lib/firebase/work/mutations";
import { caseStudySchema } from "@/utils/validation";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export const dynamic = "force-dynamic";

export async function GET(_request: Request, { params }: RouteParams) {
  try {
    const { id } = await params;
    const caseStudy = await getCaseStudyById(id);
    if (!caseStudy) {
      return NextResponse.json({ error: "Case study not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true, caseStudy });
  } catch (error: unknown) {
    console.error("Error fetching case study:", error);
    return NextResponse.json(
      { error: "Failed to fetch case study" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request, { params }: RouteParams) {
  const { id } = await params;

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
    const existing = await getCaseStudyById(id);
    if (!existing) {
      return NextResponse.json({ error: "Case study not found" }, { status: 404 });
    }

    if (validation.data.slug !== existing.slug) {
      const slugConflict = await getCaseStudyBySlug(validation.data.slug);
      if (slugConflict && slugConflict.id !== id) {
        return NextResponse.json(
          { error: "A case study with this slug already exists" },
          { status: 409 }
        );
      }
    }

    await updateCaseStudy(id, validation.data);
    return NextResponse.json({
      success: true,
      id,
      message: "Case study updated successfully",
    });
  } catch (error: unknown) {
    console.error("Error updating case study:", error);
    return NextResponse.json(
      { error: "Failed to update case study" },
      { status: 500 }
    );
  }
}

export async function DELETE(_request: Request, { params }: RouteParams) {
  try {
    const { id } = await params;
    const existing = await getCaseStudyById(id);
    if (!existing) {
      return NextResponse.json({ error: "Case study not found" }, { status: 404 });
    }

    await deleteCaseStudy(id);
    return NextResponse.json({
      success: true,
      id,
      message: "Case study deleted successfully",
    });
  } catch (error: unknown) {
    console.error("Error deleting case study:", error);
    return NextResponse.json(
      { error: "Failed to delete case study" },
      { status: 500 }
    );
  }
}
