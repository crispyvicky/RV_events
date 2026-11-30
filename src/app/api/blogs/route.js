import { ObjectId } from "mongodb";
import { requireAdmin } from "@/lib/auth-helpers";
import { DEFAULT_BLOGS } from "@/lib/blogs";
import { getDb, hasMongoConfig } from "@/lib/mongodb";

function slugify(text = "") {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function normalizeBlog(body = {}) {
  const title = (body.title || "").trim();
  return {
    title,
    slug: (body.slug || slugify(title)).trim(),
    excerpt: (body.excerpt || "").trim(),
    content: (body.content || "").trim(),
    coverImage: (body.coverImage || "").trim(),
    category: (body.category || "Planning").trim(),
    tags: Array.isArray(body.tags)
      ? body.tags.map((t) => String(t).trim()).filter(Boolean)
      : String(body.tags || "")
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
    seoTitle: (body.seoTitle || "").trim(),
    seoDescription: (body.seoDescription || "").trim(),
    published: Boolean(body.published),
    featured: Boolean(body.featured),
    publishedAt: body.publishedAt ? new Date(body.publishedAt) : new Date(),
  };
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const all = searchParams.get("all") === "1";

  if (!hasMongoConfig()) {
    return Response.json({
      blogs: all ? DEFAULT_BLOGS : DEFAULT_BLOGS.filter((b) => b.published),
    });
  }

  const db = await getDb();
  const query = all ? {} : { published: true };
  const blogs = await db
    .collection("blogs")
    .find(query)
    .sort({ publishedAt: -1, createdAt: -1 })
    .toArray();

  if (!blogs.length) {
    return Response.json({
      blogs: all ? DEFAULT_BLOGS : DEFAULT_BLOGS.filter((b) => b.published),
    });
  }

  return Response.json({
    blogs: blogs.map(({ _id, ...rest }) => ({ id: _id.toString(), ...rest })),
  });
}

export async function POST(request) {
  const { error } = await requireAdmin();
  if (error) return error;
  if (!hasMongoConfig()) {
    return Response.json({ error: "MongoDB not configured" }, { status: 400 });
  }

  const body = await request.json();
  const doc = {
    ...normalizeBlog(body),
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  if (!doc.title) {
    return Response.json({ error: "Title is required" }, { status: 400 });
  }

  const db = await getDb();
  const existing = await db.collection("blogs").findOne({ slug: doc.slug });
  if (existing) {
    return Response.json({ error: "Slug already exists" }, { status: 400 });
  }

  const result = await db.collection("blogs").insertOne(doc);
  return Response.json({ ok: true, id: result.insertedId.toString() });
}

export async function PUT(request) {
  const { error } = await requireAdmin();
  if (error) return error;
  if (!hasMongoConfig()) {
    return Response.json({ error: "MongoDB not configured" }, { status: 400 });
  }

  const body = await request.json();
  if (!body.id) return Response.json({ error: "id required" }, { status: 400 });

  const doc = normalizeBlog(body);
  const db = await getDb();
  await db.collection("blogs").updateOne(
    { _id: new ObjectId(body.id) },
    { $set: { ...doc, updatedAt: new Date() } }
  );
  return Response.json({ ok: true });
}

export async function DELETE(request) {
  const { error } = await requireAdmin();
  if (error) return error;
  if (!hasMongoConfig()) {
    return Response.json({ error: "MongoDB not configured" }, { status: 400 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) return Response.json({ error: "id required" }, { status: 400 });

  const db = await getDb();
  await db.collection("blogs").deleteOne({ _id: new ObjectId(id) });
  return Response.json({ ok: true });
}
