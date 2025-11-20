import { useCallback, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import MarkdownEditor from "@uiw/react-markdown-editor";
import { toast } from "react-hot-toast";
import { BLOG_CATEGORIES } from "../constants";

function EditBlog() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [content, setContent] = useState("");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState(BLOG_CATEGORIES[0]);
  const [status, setStatus] = useState("draft");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-color-mode", "light");
  }, []);

  const fetchBlog = useCallback(async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/blogs/${slug}`);
      const blog = res.data?.data;

      if (!blog) {
        toast.error("Blog not found");
        navigate("/blogs");
        return;
      }

      setTitle(blog.title || "");
      setContent(blog.content || "");
      setCategory(blog.category || BLOG_CATEGORIES[0]);
      setStatus(blog.status || "draft");
      setLoading(false);
    } catch (error) {
      console.error("Fetch error:", error.response?.data);
      toast.error("Failed to fetch blog");
      navigate("/blogs");
      setLoading(false);
    }
  }, [navigate, slug]);

  useEffect(() => {
    fetchBlog();
  }, [fetchBlog]);

  const updateBlog = async () => {
    if (!title.trim() || !content.trim()) {
      toast.error("Title and content required");
      return;
    }

    setSaving(true);
    try {
      const logged = JSON.parse(localStorage.getItem("loggedInUser") || "{}");
      const token = logged?.token;

      if (!token) {
        toast.error("Please login first");
        navigate("/login");
        setSaving(false);
        return;
      }

      const res = await axios.put(
        `${import.meta.env.VITE_API_URL}/blogs/${slug}`,
        {
          title: title.trim(),
          content: content.trim(),
          category,
          status,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res.data?.success) {
        toast.success("Blog updated!");
        navigate("/blogs");
      } else {
        toast.error(res.data?.message || "Update failed");
      }
    } catch (error) {
      console.error("Update error:", error.response?.data);
      toast.error(error.response?.data?.message || "Update failed");
    } finally {
      setSaving(false);
    }
  };

  if (loading)
    return <div className="text-center text-violet-200 py-20">Loading your draft...</div>;

  return (
    <div className="max-w-5xl mx-auto px-6 py-16 text-white">
      <div className="mb-10">
        <p className="uppercase text-xs tracking-[0.5em] text-violet-200">Revise & glow</p>
        <h1 className="text-4xl font-black mt-3">Tune your VioletVerse entry</h1>
        <p className="text-sm text-violet-200 mt-2">
          Adjust headings, category, or switch between draft and published states with confidence.
        </p>
      </div>

      <div className="space-y-6 glass-sheen rounded-[32px] p-8">
        <input
          type="text"
          placeholder="Update your magnetic headline"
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
          <MarkdownEditor value={content} height="500px" onChange={(val = "") => setContent(val)} />
        </div>

        <button
          className="accent-gradient text-white px-8 py-3 rounded-full cursor-pointer font-semibold hover:scale-[1.01] transition disabled:opacity-60"
          onClick={updateBlog}
          disabled={saving}
          type="button"
        >
          {saving ? "Updating..." : "Save Changes"}
        </button>
      </div>
    </div>
  );
}

export default EditBlog;