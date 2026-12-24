import { NextResponse } from "next/server";
import { getBlogPosts, getBlogPostBySlug } from "@/lib/firebase/blog/queries";
import { createBlogPost } from "@/lib/firebase/blog/mutations";
import { blogPostSchema } from "@/utils/validation";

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

    const posts = await getBlogPosts(statusParam ?? undefined);
    return NextResponse.json({
      success: true,
      posts,
      count: posts.length,
    });
  } catch (error: unknown) {
    console.error("Error fetching blog posts:", error);
    return NextResponse.json(
      { error: "Failed to fetch blog posts" },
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
    const existingBySlug = await getBlogPostBySlug(validation.data.slug);
    if (existingBySlug) {
      return NextResponse.json(
        { error: "A blog post with this slug already exists" },
        { status: 409 }
      );
    }

    const id = await createBlogPost(validation.data);
    return NextResponse.json(
      {
        success: true,
        id,
        slug: validation.data.slug,
        message: "Blog post created successfully",
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    console.error("Error creating blog post:", error);
    return NextResponse.json(
      { error: "Failed to create blog post" },
      { status: 500 }
    );
  }
}
