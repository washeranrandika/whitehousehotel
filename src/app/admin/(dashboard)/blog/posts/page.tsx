import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Plus, Pencil } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { LinkButton } from "@/components/ui/LinkButton";

export default async function BlogPostsPage() {
  let posts: Awaited<ReturnType<typeof prisma.blogPost.findMany>> = [];
  try {
    posts = await prisma.blogPost.findMany({
      include: { category: true, tags: true },
      orderBy: { createdAt: "desc" },
    });
  } catch {}

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-2xl font-bold text-primary">
            Blog Posts
          </h1>
          <p className="text-tertiary text-sm mt-0.5">{posts.length} posts</p>
        </div>
        <LinkButton
          variant="primary"
          size="sm"
          href="/admin/blog/posts/new"
          className="rounded-lg px-5 py-2.5 text-sm normal-case tracking-normal"
        >
          <Plus className="w-4 h-4" /> New Post
        </LinkButton>
      </div>

      <div className="bg-secondary rounded shadow-sm border border-tertiary overflow-hidden">
        <table className="w-full">
          <thead className="bg-secondary border-b border-tertiary">
            <tr>
              <th className="text-left px-6 py-4 text-xs font-semibold text-tertiary uppercase tracking-wider">
                Title
              </th>
              <th className="text-left px-6 py-4 text-xs font-semibold text-tertiary uppercase tracking-wider">
                Category
              </th>
              <th className="text-left px-6 py-4 text-xs font-semibold text-tertiary uppercase tracking-wider">
                Status
              </th>
              <th className="text-left px-6 py-4 text-xs font-semibold text-tertiary uppercase tracking-wider">
                Date
              </th>
              <th className="px-6 py-4" />
            </tr>
          </thead>
          <tbody className="divide-y divide-tertiary">
            {posts.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-6 py-12 text-center text-tertiary text-sm"
                >
                  No blog posts yet.{" "}
                  <Link
                    href="/admin/blog/posts/new"
                    className="text-primary hover:underline"
                  >
                    Create your first post
                  </Link>
                </td>
              </tr>
            ) : (
              posts.map((post: any) => (
                <tr
                  key={post.id}
                  className="hover:bg-secondary/50 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-medium text-sm text-primary line-clamp-1">
                        {post.title}
                      </p>
                      <p className="text-xs text-tertiary mt-0.5">
                        /{post.slug}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-tertiary">
                    {("category" in post && (post as any).category?.name) ||
                      "-"}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        post.isPublished
                          ? "bg-secondary text-primary"
                          : "bg-secondary text-primary"
                      }`}
                    >
                      {post.isPublished ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-tertiary">
                    {formatDate(post.createdAt)}
                  </td>
                  <td className="px-6 py-4">
                    <LinkButton
                      variant="ghost"
                      size="sm"
                      href={`/admin/blog/posts/${post.id}`}
                      className="rounded p-2"
                      aria-label="Edit post"
                    >
                      <Pencil className="w-4 h-4" />
                    </LinkButton>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
