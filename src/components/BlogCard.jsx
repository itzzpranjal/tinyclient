import React from "react";
import { Link } from "react-router-dom";

function BlogCard({
  _id,
  title,
  author = {},
  updatedAt,
  publishedAt,
  category,
  status,
  slug,
  content,
  likesCount = 0,
  commentCount = 0,
  likedByUser = false,
  onLike = () => {},
}) {
  const blogData = {
    _id,
    title,
    author,
    updatedAt,
    publishedAt,
    category,
    status,
    slug,
    content,
  };

  const excerpt = content
    ? content.replace(/[#>*_`]/g, "").slice(0, 160) + (content.length > 160 ? "..." : "")
    : "Dive into this freshly minted story.";

  return (
    <article className="violet-card rounded-3xl p-6 border border-white/10 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <span className="text-xs uppercase tracking-[0.5em] text-violet-200">{category}</span>
        {status !== "published" && (
          <span className="px-3 py-1 rounded-full text-xs bg-white/10 border border-white/20">
            {status}
          </span>
        )}
      </div>

      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-lg font-semibold">
          {author?.name?.substring?.(0, 1) || "A"}
        </div>
        <div>
          <p className="font-semibold">{author?.name}</p>
          <p className="text-xs text-violet-200">
            {new Date(publishedAt || updatedAt).toLocaleDateString()}
          </p>
        </div>
      </div>

      <h2 className="text-2xl font-black leading-tight">{title}</h2>
      <p className="text-sm text-violet-100">{excerpt}</p>

      <div className="flex items-center justify-between text-sm text-violet-200">
        <div className="flex items-center gap-4">
          <button
            onClick={onLike}
            className={`flex items-center gap-1 transition ${
              likedByUser ? "text-pink-300" : "hover:text-white"
            }`}
            type="button"
          >
            <span>{likedByUser ? "♥" : "♡"}</span> {likesCount} likes
          </button>
          <div className="flex items-center gap-1">💬 {commentCount} comments</div>
        </div>

        <Link
          className="text-white font-semibold underline-offset-4 hover:underline"
          to={`/blog/${slug}`}
          state={{ blog: blogData }}
        >
          Read story →
        </Link>
      </div>
    </article>
  );
}

export default BlogCard;
