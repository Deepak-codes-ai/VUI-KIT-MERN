import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  TbArrowLeft,
  TbPhoto,
  TbSend,
  TbDeviceFloppy,
  TbEye,
  TbX,
} from "react-icons/tb";
import { useNavigate } from "react-router-dom";

const WriteArticle = () => {
  const navigate = useNavigate();

  const [article, setArticle] = useState({
    title: "",
    description: "",
    category: "React",
    tags: "",
    content: "",
    coverImage: "",
  });

  const [preview, setPreview] = useState(false);

  const handleChange = (e) => {
    setArticle({
      ...article,
      [e.target.name]: e.target.value,
    });
  };

  const handlePublish = () => {
    if (!article.title || !article.content) {
      alert("Title and content are required");
      return;
    }

    console.log("ARTICLE:", article);

    // Later:
    // axios.post(ServerURL + "/api/articles/create", article)

    alert("Article published!");
  };

  const handleDraft = () => {
    console.log("DRAFT:", article);
    alert("Article saved as draft!");
  };

  if (preview) {
    return (
      <div className="min-h-screen bg-[#120d08] text-white px-4 py-8">
        <div className="max-w-4xl mx-auto">

          <button
            onClick={() => setPreview(false)}
            className="flex items-center gap-2 text-white/50 hover:text-white mb-8 cursor-pointer"
          >
            <TbArrowLeft size={20} />
            Back to Editor
          </button>

          <div className="mb-8">
            <span className="text-orange-500 text-xs font-bold uppercase tracking-[2px]">
              {article.category}
            </span>

            <h1 className="text-4xl sm:text-5xl font-bold mt-3">
              {article.title || "Untitled Article"}
            </h1>

            <p className="text-white/40 mt-4">
              {article.description}
            </p>

            <div className="flex gap-3 mt-5 text-xs text-white/30">
              <span>By Deepak</span>
              <span>•</span>
              <span>Today</span>
            </div>
          </div>

          {article.coverImage && (
            <img
              src={article.coverImage}
              alt={article.title}
              className="w-full h-64 object-cover rounded-2xl mb-8"
            />
          )}

          <article className="text-white/75 leading-8 whitespace-pre-wrap">
            {article.content}
          </article>

          <div className="flex flex-wrap gap-2 mt-10">
            {article.tags
              .split(",")
              .filter(Boolean)
              .map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs"
                >
                  #{tag.trim()}
                </span>
              ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-[#120d08] text-white px-4 sm:px-6 lg:px-10 py-6"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">

          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-white/50 hover:text-white transition-all cursor-pointer"
          >
            <TbArrowLeft size={21} />
            Back
          </button>

          <div className="flex items-center gap-2">

            <button
              onClick={() => setPreview(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.05] border border-white/10 text-white/60 hover:text-white hover:bg-white/[0.08] transition-all cursor-pointer"
            >
              <TbEye size={18} />
              Preview
            </button>

            <button
              onClick={handleDraft}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.05] border border-white/10 text-white/60 hover:text-white transition-all cursor-pointer"
            >
              <TbDeviceFloppy size={18} />
              Save Draft
            </button>

            <button
              onClick={handlePublish}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-orange-500 text-black font-bold hover:bg-orange-400 transition-all cursor-pointer"
            >
              <TbSend size={18} />
              Publish
            </button>

          </div>
        </div>

        {/* Editor */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl border border-white/[0.08] bg-white/[0.02] overflow-hidden"
        >

          <div className="p-5 sm:p-8 space-y-6">

            {/* Title */}
            <div>
              <label className="text-xs text-white/40 uppercase tracking-wider">
                Article Title
              </label>

              <input
                name="title"
                value={article.title}
                onChange={handleChange}
                placeholder="Enter your article title..."
                className="w-full mt-2 bg-transparent text-3xl sm:text-4xl font-bold outline-none placeholder:text-white/15"
              />
            </div>

            {/* Description */}
            <div>
              <label className="text-xs text-white/40 uppercase tracking-wider">
                Description
              </label>

              <textarea
                name="description"
                value={article.description}
                onChange={handleChange}
                rows={3}
                placeholder="Write a short description..."
                className="w-full mt-2 bg-white/[0.03] border border-white/[0.07] rounded-xl p-4 text-sm text-white/70 outline-none resize-none focus:border-orange-500/30"
              />
            </div>

            {/* Category + Tags */}
            <div className="grid sm:grid-cols-2 gap-4">

              <div>
                <label className="text-xs text-white/40 uppercase tracking-wider">
                  Category
                </label>

                <select
                  name="category"
                  value={article.category}
                  onChange={handleChange}
                  className="w-full mt-2 bg-[#1c120c] border border-white/[0.08] rounded-xl px-4 py-3 text-sm outline-none"
                >
                  <option>React</option>
                  <option>JavaScript</option>
                  <option>UI/UX</option>
                  <option>Frontend</option>
                  <option>Development</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-white/40 uppercase tracking-wider">
                  Tags
                </label>

                <input
                  name="tags"
                  value={article.tags}
                  onChange={handleChange}
                  placeholder="react, javascript, frontend"
                  className="w-full mt-2 bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-sm outline-none focus:border-orange-500/30"
                />
              </div>

            </div>

            {/* Cover Image */}
            <div>
              <label className="text-xs text-white/40 uppercase tracking-wider">
                Cover Image URL
              </label>

              <div className="relative">
                <TbPhoto
                  size={19}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-white/25"
                />

                <input
                  name="coverImage"
                  value={article.coverImage}
                  onChange={handleChange}
                  placeholder="https://example.com/image.jpg"
                  className="w-full mt-2 bg-white/[0.03] border border-white/[0.08] rounded-xl pl-10 pr-4 py-3 text-sm outline-none focus:border-orange-500/30"
                />
              </div>
            </div>

            {/* Content */}
            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs text-white/40 uppercase tracking-wider">
                  Article Content
                </label>

                <span className="text-[10px] text-white/20">
                  Markdown supported
                </span>
              </div>

              <textarea
                name="content"
                value={article.content}
                onChange={handleChange}
                placeholder={`# Introduction

Write your article here...

## What will you learn?

Explain your topic here.

## Example

Write your code explanation here...

## Conclusion

Finish your article here.`}
                className="w-full mt-2 min-h-[450px] bg-[#0d0906] border border-white/[0.08] rounded-2xl p-5 text-sm sm:text-base text-white/75 leading-7 outline-none resize-y focus:border-orange-500/30 font-mono"
              />
            </div>

          </div>
        </motion.div>

        {/* Bottom info */}
        <div className="mt-4 flex items-center justify-between text-xs text-white/20">
          <span>
            Your article will be reviewed before publishing.
          </span>

          <span>
            {article.content.length} characters
          </span>
        </div>

      </div>
    </div>
  );
};

export default WriteArticle;