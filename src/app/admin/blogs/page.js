"use client";

import { useEffect, useState } from "react";

const empty = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  coverImage: "",
  category: "Planning",
  tags: "",
  seoTitle: "",
  seoDescription: "",
  published: true,
  featured: false,
  publishedAt: new Date().toISOString().slice(0, 10),
};

export default function AdminBlogsPage() {
  const [blogs, setBlogs] = useState([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  async function load() {
    const res = await fetch("/api/blogs?all=1");
    const data = await res.json();
    setBlogs(data.blogs || []);
  }

  useEffect(() => {
    load();
  }, []);

  function update(e) {
    const { name, value, type, checked } = e.target;
    setForm((p) => ({ ...p, [name]: type === "checkbox" ? checked : value }));
  }

  async function save(e) {
    e.preventDefault();
    setMessage("");
    const method = editingId ? "PUT" : "POST";
    const payload = editingId ? { ...form, id: editingId } : form;
    const res = await fetch("/api/blogs", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) {
      setMessage(data.error || "Save failed");
      return;
    }
    setForm(empty);
    setEditingId(null);
    setMessage("Saved");
    load();
  }

  async function remove(id) {
    if (!id || id.length < 10) {
      setMessage("Seed blogs into MongoDB first (Dashboard → Seed defaults), then edit/delete.");
      return;
    }
    if (!confirm("Delete this blog post?")) return;
    await fetch(`/api/blogs?id=${id}`, { method: "DELETE" });
    load();
  }

  function edit(post) {
    setEditingId(post.id || null);
    setForm({
      title: post.title || "",
      slug: post.slug || "",
      excerpt: post.excerpt || "",
      content: post.content || "",
      coverImage: post.coverImage || "",
      category: post.category || "Planning",
      tags: Array.isArray(post.tags) ? post.tags.join(", ") : post.tags || "",
      seoTitle: post.seoTitle || "",
      seoDescription: post.seoDescription || "",
      published: post.published !== false,
      featured: Boolean(post.featured),
      publishedAt: post.publishedAt
        ? new Date(post.publishedAt).toISOString().slice(0, 10)
        : new Date().toISOString().slice(0, 10),
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold">Blogs</h1>
        <p className="text-sm text-zinc-500">
          SEO articles for /blog — create, edit, publish, delete
        </p>
      </div>

      <form
        onSubmit={save}
        className="grid gap-3 rounded-xl border border-zinc-200 bg-white p-5 md:grid-cols-2"
      >
        {[
          ["title", "Title"],
          ["slug", "Slug"],
          ["category", "Category"],
          ["coverImage", "Cover image URL"],
          ["seoTitle", "SEO title"],
          ["publishedAt", "Publish date"],
        ].map(([name, label]) => (
          <div key={name}>
            <label className="admin-label">{label}</label>
            <input
              className="admin-input"
              name={name}
              type={name === "publishedAt" ? "date" : "text"}
              value={form[name]}
              onChange={update}
              required={name === "title"}
            />
          </div>
        ))}
        <div className="md:col-span-2">
          <label className="admin-label">SEO description</label>
          <input
            className="admin-input"
            name="seoDescription"
            value={form.seoDescription}
            onChange={update}
          />
        </div>
        <div className="md:col-span-2">
          <label className="admin-label">Tags (comma separated)</label>
          <input className="admin-input" name="tags" value={form.tags} onChange={update} />
        </div>
        <div className="md:col-span-2">
          <label className="admin-label">Excerpt</label>
          <textarea
            className="admin-input"
            name="excerpt"
            rows={2}
            value={form.excerpt}
            onChange={update}
            required
          />
        </div>
        <div className="md:col-span-2">
          <label className="admin-label">Content (paragraphs separated by blank lines)</label>
          <textarea
            className="admin-input"
            name="content"
            rows={8}
            value={form.content}
            onChange={update}
            required
          />
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="published" checked={form.published} onChange={update} />
          Published
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="featured" checked={form.featured} onChange={update} />
          Featured
        </label>
        <div className="flex items-center gap-3 md:col-span-2">
          <button type="submit" className="rounded-md bg-zinc-900 px-4 py-2 text-sm text-white">
            {editingId ? "Update post" : "Create post"}
          </button>
          {editingId && (
            <button
              type="button"
              className="rounded-md border border-zinc-300 px-4 py-2 text-sm"
              onClick={() => {
                setEditingId(null);
                setForm(empty);
              }}
            >
              Cancel
            </button>
          )}
          {message && <p className="text-sm text-zinc-600">{message}</p>}
        </div>
      </form>

      <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-zinc-50 text-xs uppercase tracking-wide text-zinc-500">
            <tr>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {blogs.map((post) => (
              <tr key={post.slug} className="border-t border-zinc-100">
                <td className="px-4 py-3">
                  <p className="font-medium">{post.title}</p>
                  <p className="text-xs text-zinc-500">/blog/{post.slug}</p>
                </td>
                <td className="px-4 py-3">
                  {post.published !== false ? "Published" : "Draft"}
                </td>
                <td className="px-4 py-3">{post.category}</td>
                <td className="px-4 py-3 text-right">
                  <button
                    type="button"
                    className="mr-3 text-xs text-zinc-600 hover:text-zinc-900"
                    onClick={() => edit(post)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="text-xs text-red-600 hover:text-red-800"
                    onClick={() => remove(post.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
