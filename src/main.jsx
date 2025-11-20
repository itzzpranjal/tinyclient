import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Routes, Route } from "react-router";
import { Toaster } from "react-hot-toast";
import AllBlogs from "./views/AllBlogs";
import NewBlog from "./views/NewBlog";
import EditBlog from "./views/EditBlog";
import Signup from "./views/Signup";
import Login from "./views/Login";
import ReadBlog from "./views/ReadBlog";
import App from "./App.jsx";
import About from "./views/About.jsx";
import Contact from "./views/Contact.jsx";
import { ensureGuestSession } from "./util";

const startApp = async () => {
  await ensureGuestSession();

  createRoot(document.getElementById("root")).render(
    <StrictMode>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/blogs" element={<AllBlogs />} />
          <Route path="/new" element={<NewBlog />} />
          <Route path="/edit/:id" element={<EditBlog />} />
          <Route path="/blog/:slug" element={<ReadBlog />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<h1 className="text-center mt-4">404 Not Found</h1>} />
        </Routes>
      </BrowserRouter>
      <Toaster position="top-right" />
    </StrictMode>
  );
};

startApp();
