import React, { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { toast } from "react-hot-toast";
import BlogCard from "../components/BlogCard";
import { getAuthHeaders, getCurrentUser, ensureGuestSession } from "./../util";

const filterOptions = [
  { value: "published", label: "Featured" },
  { value: "mine", label: "My Drafts" },
];

function AllBlogs() {
  const [user, setUser] = useState(null);
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("published");
  const apiBase = import.meta.env.VITE_API_URL;

  const fetchBlogs = useCallback(async () => {
    setLoading(true);
    try {
      let url = `${apiBase}/blogs?status=published`;
      if (filter === "mine" && user?._id) {
        url = `${apiBase}/blogs?author=${user._id}`;
      } else if (filter !== "mine") {
        url = `${apiBase}/blogs?status=${filter}`;
      }
      const response = await axios.get(url);
      setBlogs(response.data.data || []);
    } catch (error) {
      console.error("Error fetching blogs:", error);
      toast.error(error.response?.data?.message || "Unable to load blogs");
    } finally {
      setLoading(false);
    }
  }, [apiBase, filter, user?._id]);

  useEffect(() => {
    const currentUser = getCurrentUser();
    setUser(currentUser);
  }, []);

  useEffect(() => {
    fetchBlogs();
  }, [fetchBlogs]);

  useEffect(() => {
    window.addEventListener("focus", fetchBlogs);
    return () => window.removeEventListener("focus", fetchBlogs);
  }, [fetchBlogs]);

  const handleLike = async (slug) => {
    try {
      let activeUser = user;
      if (!activeUser) {
        activeUser = await ensureGuestSession();
        if (activeUser) {
          setUser(activeUser);
        }
      }

      if (!activeUser) {
        toast.error("Unable to establish a session. Please try again.");
        return;
      }

      const response = await axios.post(
        `${apiBase}/blogs/${slug}/like`,
        {},
        { headers: getAuthHeaders() }
      );

      setBlogs((prev) =>
        prev.map((blog) =>
          blog.slug === slug
            ? {
                ...blog,
                likesCount: response.data.likesCount,
                likes: updateLikesArray(blog.likes, activeUser._id, response.data.liked),
              }
            : blog
        )
      );
    } catch (error) {
      console.error("Error liking blog:", error);
      toast.error(error.response?.data?.message || "Unable to react");
    }
  };

  const updateLikesArray = (likes = [], userId, liked) => {
    const normalized = (likes || []).map((like) => like?.toString?.() ?? like);
    if (liked) {
      if (normalized.includes(userId)) return likes;
      return [...normalized, userId];
    }
    return normalized.filter((id) => id !== userId);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-16 text-[#f5f3ff]">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">
        <div>
          <p className="uppercase text-xs tracking-[0.5em] text-violet-300">Violet Library</p>
          <h1 className="text-4xl font-black mt-3">Stories curated for night owls</h1>
          <p className="text-violet-200 mt-2">
            {user ? `Hey ${user.name}, pick up where you left off.` : "Sign in to follow writers and save drafts."}
          </p>
        </div>
        <Link
          to="/new"
          className="px-6 py-3 rounded-full accent-gradient font-semibold shadow-xl text-center"
        >
          Craft a New Entry
        </Link>
      </div>

      <div className="flex gap-4 flex-wrap mb-10">
        {filterOptions.map((option) => (
          <button
            key={option.value}
            onClick={() => setFilter(option.value)}
            className={`px-4 py-2 rounded-full border text-sm uppercase tracking-wide ${
              filter === option.value ? "accent-gradient" : "border-white/20 text-violet-200"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="text-center text-violet-200">Loading fresh ink...</div>
      ) : blogs.length > 0 ? (
        <div className="grid md:grid-cols-2 gap-6">
          {blogs.map((blog) => (
            <BlogCard
              key={blog._id}
              {...blog}
              onLike={() => handleLike(blog.slug)}
              likedByUser={Boolean(
                blog.likes?.map((id) => id?.toString?.() ?? id).includes(user?._id)
              )}
            />
          ))}
        </div>
      ) : (
        <div className="text-center text-violet-300">
          Nothing here yet. {filter === "mine" ? "Start drafting your first post!" : "Be the first to publish today."}
        </div>
      )}
    </div>
  );
}

export default AllBlogs;
