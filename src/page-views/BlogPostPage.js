"use client";

import React from "react";
import BlogPostTopSection from "@/components/BlogPostPage/BlogPostTopSection";
import BlogInfoAndShareSection from "@/components/BlogPostPage/BlogInfoAndShareSection";
import BlogContentSection from "@/components/BlogPostPage/BlogContentSection";
import KeepReadingSection from "@/components/BlogPostPage/KeepReadingSection";
import PageSuggestionsSection from "@/components/BlogPostPage/PageSuggestionsSection";
import Loading from "@/components/Loading/Loading";
import ErrorMessage from "@/components/ErrorMessage/ErrorMessage";
import { useLanguage } from "@/context/LanguageContext";
import blogPostTranslations from "@/translations/blogPost";

/**
 * Blog Post Page
 * Renders a blog post with details, content, and related sections.
 */
const BlogPostPage = ({ blogPost, writingsContent, error }) => {
  // translation
  const { language } = useLanguage();
  const t = blogPostTranslations[language];

  if (error) {
    return <ErrorMessage />;
  }

  if (!blogPost) {
    return <Loading />;
  }

  return (
    <div className="w-full center flex-col max-md:bg-bg-mobile-primary">
      <BlogPostTopSection blogPost={blogPost} t={t} />
      <BlogInfoAndShareSection blogPost={blogPost} t={t} />
      <BlogContentSection blogPost={blogPost} t={t} />
      <KeepReadingSection
        blogPost={blogPost}
        writingsContent={writingsContent}
        error={error}
        language={language}
        t={t}
      />
      <PageSuggestionsSection t={t} />
    </div>
  );
};

export default BlogPostPage;
