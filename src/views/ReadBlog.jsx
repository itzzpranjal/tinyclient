import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import MarkdownPreview from "@uiw/react-markdown-preview";
import { toast } from "react-hot-toast";
import { getAuthHeaders, getCurrentUser, ensureGuestSession } from "../util";

function ReadBlog() {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [loading, setLoading] = useState(true);
  const [commentLoading, setCommentLoading] = useState(false);
  const [likeLoading, setLikeLoading] = useState(false);
  const [sessionUser, setSessionUser] = useState(getCurrentUser());
  const apiBase = import.meta.env.VITE_API_URL;

  const loadBlog = useCallback(async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${apiBase}/blogs/${slug}`);
      setBlog(response.data.data);
      localStorage.setItem("selectedBlog", JSON.stringify(response.data.data));
    } catch (error) {
      console.error("Error loading blog:", error);
      const saved = localStorage.getItem("selectedBlog");
      if (saved) {
        setBlog(JSON.parse(saved));
        toast("Showing cached version");
      } else {
        toast.error("Unable to load blog");
      }
    } finally {
      setLoading(false);
    }
  }, [apiBase, slug]);

  const loadComments = useCallback(async () => {
    try {
      const response = await axios.get(`${apiBase}/blogs/${slug}/comments`);
      setComments(response.data.comments || []);
    } catch (error) {
      console.error("Error loading comments:", error);
    }
  }, [apiBase, slug]);

  useEffect(() => {
    loadBlog();
    loadComments();
  }, [loadBlog, loadComments]);

  useEffect(() => {
    ensureGuestSession().then((guest) => {
      if (guest) {
        setSessionUser(guest);
      }
    });
  }, []);

  const handleLike = async () => {
    let activeUser = sessionUser;
    if (!activeUser) {
      activeUser = await ensureGuestSession();
      if (activeUser) {
        setSessionUser(activeUser);
      }
    }

    if (!activeUser) {
      toast.error("Unable to start a session. Please try again.");
      return;
    }

    try {
      setLikeLoading(true);
      const response = await axios.post(
        `${apiBase}/blogs/${slug}/like`,
        {},
        { headers: getAuthHeaders() }
      );
      setBlog((prev) =>
        prev
          ? {
              ...prev,
              likesCount: response.data.likesCount,
              likes: toggleLikeArray(prev.likes, activeUser._id, response.data.liked),
            }
          : prev
      );
    } catch (error) {
      console.error("Error liking blog:", error);
      toast.error(error.response?.data?.message || "Unable to react");
    } finally {
      setLikeLoading(false);
    }
  };

  const toggleLikeArray = (likes = [], userId, liked) => {
    const normalized = likes.map((like) => like?.toString?.() ?? like);
    if (liked) {
      if (normalized.includes(userId)) return likes;
      return [...normalized, userId];
    }
    return normalized.filter((id) => id !== userId);
  };

  const handleComment = async () => {
    let activeUser = sessionUser;
    if (!activeUser) {
      activeUser = await ensureGuestSession();
      if (activeUser) {
        setSessionUser(activeUser);
      }
    }

    if (!activeUser) {
      toast.error("Unable to start a session. Please try again.");
      return;
    }

    if (!newComment.trim()) {
      toast.error("Comment cannot be empty");
      return;
    }

    try {
      setCommentLoading(true);
      const response = await axios.post(
        `${apiBase}/blogs/${slug}/comments`,
        { content: newComment.trim() },
        { headers: getAuthHeaders() }
      );
      setComments((prev) => [response.data.comment, ...prev]);
      setBlog((prev) =>
        prev ? { ...prev, commentCount: response.data.commentCount } : prev
      );
      setNewComment("");
    } catch (error) {
      console.error("Error posting comment:", error);
      toast.error(error.response?.data?.message || "Unable to comment");
    } finally {
      setCommentLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center text-violet-200 py-20">Loading story...</div>;
  }

  if (!blog) {
    return (
      <div className="p-6 text-center text-red-500">
        No blog data found.
      </div>
    );
  }

  const likedByUser = blog.likes
    ?.map((id) => id?.toString?.() ?? id)
    .includes(sessionUser?._id);

  return (
    <div className="max-w-5xl mx-auto px-6 py-16 text-[#f5f3ff]">
      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.5em] text-violet-200">VioletVerse exclusives</p>
        <h1 className="text-5xl font-black mt-4 leading-tight">{blog.title}</h1>
        <div className="flex flex-wrap gap-4 mt-6 items-center text-sm text-violet-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-lg font-semibold">
              {blog.author?.name?.substring?.(0, 1) || "A"}
            </div>
            <div>
              <p className="text-white font-semibold">{blog.author?.name}</p>
              <p className="text-xs text-violet-300">{blog.author?.email}</p>
            </div>
          </div>
          <span>•</span>
          <span>
            Published {new Date(blog.publishedAt || blog.updatedAt).toLocaleString()}
          </span>
          <span>•</span>
          <span className="px-3 py-1 rounded-full border border-white/10 text-xs uppercase tracking-wide">
            {blog.category}
          </span>
        </div>
      </div>

      <div className="glass-sheen rounded-[32px] p-8 mb-12">
        <div className="flex flex-wrap gap-4 items-center mb-6">
          <button
            onClick={handleLike}
            disabled={likeLoading}
            className={`px-5 py-2 rounded-full border text-sm tracking-wide flex items-center gap-2 ${
              likedByUser ? "border-pink-300 text-pink-200" : "border-white/20"
            }`}
            type="button"
          >
            {likedByUser ? "♥ Loved" : "♡ Appreciate"} {blog.likesCount || 0}
          </button>
          <div className="text-xs uppercase tracking-[0.4em] text-violet-200">
            {blog.commentCount || comments.length} comments
          </div>
        </div>
        <div className="prose max-w-none prose-invert">
          <MarkdownPreview source={blog.content} />
        </div>
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-black mb-4">Respond to this story</h2>
        <div className="violet-card rounded-3xl p-6 border border-white/10 space-y-4">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            rows="4"
            placeholder={sessionUser ? "Share your thoughts..." : "Creating guest session..."}
            className="w-full bg-transparent border border-white/10 rounded-2xl p-4 text-sm focus:outline-none focus:border-violet-300"
          />
          <button
            onClick={handleComment}
            disabled={commentLoading}
            className="self-end px-6 py-2 rounded-full accent-gradient font-semibold disabled:opacity-50"
            type="button"
          >
            {commentLoading ? "Posting..." : "Post Comment"}
          </button>
        </div>
      </section>

      <section className="space-y-4">
        {comments.length === 0 ? (
          <p className="text-violet-200">No comments yet. Be the first spark!</p>
        ) : (
          comments.map((comment) => (
            <div
              key={comment._id}
              className="glass-sheen rounded-3xl p-5 border border-white/5"
            >
              <div className="flex items-center justify-between text-sm text-violet-200 mb-2">
                <span className="font-semibold text-white">{comment.user?.name}</span>
                <span>{new Date(comment.createdAt).toLocaleString()}</span>
              </div>
              <p className="text-violet-100 text-sm leading-relaxed">{comment.content}</p>
            </div>
          ))
        )}
      </section>

      <div className="mt-12 flex gap-4">
        <Link to="/blogs" className="px-5 py-2 rounded-full border border-white/20 hover:bg-white/10 transition">
          ← Back to library
        </Link>
        <Link to="/new" className="px-5 py-2 rounded-full accent-gradient">
          Publish your own
        </Link>
      </div>
    </div>
  );
}

export default ReadBlog;
