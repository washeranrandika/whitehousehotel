"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { LinkButton } from "@/components/ui/LinkButton";
import { slugify } from "@/lib/utils";

export default function NewBlogPostPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [author, setAuthor] = useState("White House Hotel Team");
  const [isPublished, setIsPublished] = useState(false);
  const [isFeatured, setIsFeatured] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/blog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, slug, excerpt, content, author, isPublished, isFeatured }),
      });
      if (res.ok) {
        router.push("/admin/blog/posts");
      } else {
        setError("Failed to create post");
      }
    } catch {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl">
      <Link href="/admin/blog/posts" className="inline-flex items-center gap-2 text-tertiary hover:text-primary text-sm mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to Blog Posts
      </Link>
      <h1 className="font-serif text-2xl font-bold text-primary mb-8">New Blog Post</h1>

      {error && <div className="mb-6 p-3 bg-red-50 border border-red-200 rounded text-red-600 text-sm">{error}</div>}

      <form onSubmit={onSubmit} className="space-y-6">
        <div className="bg-secondary rounded shadow-sm border border-tertiary p-8 space-y-5">
          <div>
            <label className="block text-xs font-semibold text-tertiary uppercase tracking-wider mb-1.5">Title *</label>
            <input
              value={title}
              onChange={(e) => { setTitle(e.target.value); setSlug(slugify(e.target.value)); }}
              required
              className="w-full px-4 py-3 rounded-lg border border-tertiary text-sm focus:outline-none focus:border-tertiary transition"
              placeholder="Post title..."
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-tertiary uppercase tracking-wider mb-1.5">Slug</label>
            <input
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-tertiary text-sm focus:outline-none focus:border-tertiary transition bg-secondary"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-tertiary uppercase tracking-wider mb-1.5">Excerpt</label>
            <textarea
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              rows={2}
              className="w-full px-4 py-3 rounded-lg border border-tertiary text-sm focus:outline-none focus:border-tertiary transition resize-none"
              placeholder="Brief summary..."
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-tertiary uppercase tracking-wider mb-1.5">Content (HTML) *</label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
              rows={15}
              className="w-full px-4 py-3 rounded-lg border border-tertiary text-sm focus:outline-none focus:border-tertiary transition resize-y font-mono"
              placeholder="Write your post content in HTML..."
            />
            <p className="text-xs text-tertiary mt-1">Tip: Supports HTML. A rich text editor integration is coming soon.</p>
          </div>
          <div>
            <label className="block text-xs font-semibold text-tertiary uppercase tracking-wider mb-1.5">Author</label>
            <input
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-tertiary text-sm focus:outline-none focus:border-tertiary transition"
            />
          </div>
          <div className="flex gap-8">
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" checked={isPublished} onChange={(e) => setIsPublished(e.target.checked)} className="w-4 h-4 accent-" />
              <span className="text-sm text-primary">Publish now</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" checked={isFeatured} onChange={(e) => setIsFeatured(e.target.checked)} className="w-4 h-4 accent-" />
              <span className="text-sm text-primary">Featured post</span>
            </label>
          </div>
        </div>

        <div className="flex gap-3">
          <Button type="submit" variant="primary" loading={loading}>Create Post</Button>
          <LinkButton href="/admin/blog/posts" variant="secondary">Cancel</LinkButton>
        </div>
      </form>
    </div>
  );
}
