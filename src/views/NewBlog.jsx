import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import MarkdownEditor from "@uiw/react-markdown-editor";
import { toast } from "react-hot-toast";
import { BLOG_CATEGORIES } from "../constants";

function NewBlog() {
  const navigate = useNavigate();
  const [content, setContent] = useState("");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState(BLOG_CATEGORIES[0]);
  const [status, setStatus] = useState("published");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-color-mode", "light");
  }, []);

  const saveBlog = async () => {
    if (!title.trim()) {
      toast.error("Title is required");
      return;
    }
    if (!content.trim()) {
      toast.error("Content is required");
      return;
    }

    setLoading(true);
    try {
      const logged = JSON.parse(localStorage.getItem("loggedInUser"));
      const token = logged?.token;

      if (!token) {
        toast.error("Authentication required. Please login again.");
        navigate("/login");
        setLoading(false);
        return;
      }

      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/blogs`,
        {
          title: title.trim(),
          content: content.trim(),
          category,
          status,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (response?.data?.success) {
        toast.success("Story published in VioletVerse!");
        setTimeout(() => {
          navigate("/blogs");
        }, 1200);
      } else {
        toast.error(response?.data?.message || "Failed to create blog");
      }
    } catch (error) {
      console.error("Full error:", error);
      if (error.response?.status === 401) {
        toast.error("Unauthorized. Please login again.");
        navigate("/login");
      } else {
        toast.error(error.response?.data?.message || error.message || "Failed to create blog");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-16 text-white">
      <div className="mb-10">
        <p className="uppercase text-xs tracking-[0.5em] text-violet-200">Creator studio</p>
        <h1 className="text-4xl font-black mt-3">Compose a violet-toned story</h1>
        <p className="text-sm text-violet-200 mt-2">
          Markdown friendly editor, live preview, and easy controls to ship drafts or publish instantly.
        </p>
      </div>

      <div className="space-y-6 glass-sheen rounded-[32px] p-8">
        <input
          type="text"
          placeholder="Give your story a magnetic title"
          className="w-full bg-black/20 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-violet-300"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <div className="flex flex-col md:flex-row gap-4">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="flex-1 bg-black/20 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-violet-300"
          >
            {BLOG_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="flex-1 bg-black/20 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-violet-300"
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
        </div>

        <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#0d031f]">
          <MarkdownEditor value={content} height="500px" onChange={(value) => setContent(value || "")} />
        </div>

        <div className="flex flex-wrap gap-4">
          <button
            className="accent-gradient text-white px-8 py-3 rounded-full cursor-pointer font-semibold hover:scale-[1.01] transition disabled:opacity-60"
            type="button"
            onClick={saveBlog}
            disabled={loading}
          >
            {loading ? "Publishing..." : status === "draft" ? "Save Draft" : "Publish Story"}
          </button>

          <button
            className="border border-white/20 text-white px-8 py-3 rounded-full cursor-pointer hover:bg-white/10 transition font-semibold"
            type="button"
            onClick={() => navigate("/blogs")}
            disabled={loading}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default NewBlog;
