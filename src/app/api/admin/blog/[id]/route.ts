import { NextResponse } from "next/server";
import { getBlogPostById, getBlogPostBySlug } from "@/lib/firebase/blog/queries";
import { updateBlogPost, deleteBlogPost } from "@/lib/firebase/blog/mutations";
import { blogPostSchema } from "@/utils/validation";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export const dynamic = "force-dynamic";

export async function GET(_request: Request, { params }: RouteParams) {
  try {
    const { id } = await params;
    const post = await getBlogPostById(id);
    if (!post) {
      return NextResponse.json({ error: "Blog post not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true, post });
  } catch (error: unknown) {
    console.error("Error fetching blog post:", error);
    return NextResponse.json(
      { error: "Failed to fetch blog post" },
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

  const validation = blogPostSchema.safeParse(body);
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
    const existing = await getBlogPostById(id);
    if (!existing) {
      return NextResponse.json({ error: "Blog post not found" }, { status: 404 });
    }

    if (validation.data.slug !== existing.slug) {
      const slugConflict = await getBlogPostBySlug(validation.data.slug);
      if (slugConflict && slugConflict.id !== id) {
        return NextResponse.json(
          { error: "A blog post with this slug already exists" },
          { status: 409 }
        );
      }
    }

    await updateBlogPost(id, validation.data);
    return NextResponse.json({
      success: true,
      id,
      message: "Blog post updated successfully",
    });
  } catch (error: unknown) {
    console.error("Error updating blog post:", error);
    return NextResponse.json(
      { error: "Failed to update blog post" },
      { status: 500 }
    );
  }
}

export async function DELETE(_request: Request, { params }: RouteParams) {
  try {
    const { id } = await params;
    const existing = await getBlogPostById(id);
    if (!existing) {
      return NextResponse.json({ error: "Blog post not found" }, { status: 404 });
    }

    await deleteBlogPost(id);
    return NextResponse.json({
      success: true,
      id,
      message: "Blog post deleted successfully",
    });
  } catch (error: unknown) {
    console.error("Error deleting blog post:", error);
    return NextResponse.json(
      { error: "Failed to delete blog post" },
      { status: 500 }
    );
  }
}
