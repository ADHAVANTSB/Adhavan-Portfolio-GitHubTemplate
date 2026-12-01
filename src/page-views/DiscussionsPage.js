"use client";

import React, { useState, useEffect } from "react";
import Loading from "@/components/Loading/Loading";
import ErrorMessage from "@/components/ErrorMessage/ErrorMessage";
import DiscussionsHeader from "@/components/DiscussionsPage/DiscussionsHeader";
import CommentsSection from "@/components/DiscussionsPage/CommentsSection";
import DiscussionSideBar from "@/components/DiscussionsPage/DiscussionSideBar";
import FixedBar from "@/components/DiscussionsPage/FixedBar";
import { useLanguage } from "@/context/LanguageContext";
import discussionsTranslations from "@/translations/discussions";
import { seedComments } from "@/data/seedComments";

/**
 * Discussions Page
 * Simulates user discussions with a comment section and a sidebar.
 */
const DiscussionsPage = ({ discussionContent, generalInfoContent, error }) => {
  // translation
  const { language } = useLanguage();
  const t = discussionsTranslations[language];

  // State for handling loading, errors, and comments
  const [loading, setLoading] = useState(true);
  const [dbError, setDbError] = useState(false);
  const [topComment, setTopComment] = useState(null);
  const [normalComments, setNormalComments] = useState([]);

  // Fetch comments from the database
  useEffect(() => {
    const fetchComments = async () => {
      try {
        const response = await fetch("/api/comments");
        if (!response.ok) throw new Error("Failed to fetch comments");
        const comments = await response.json();

        // Find the top comment (The first comment at the top written by the author)
        const top = comments.find((comment) => comment.isTopComment);
        setTopComment(top);

        // Filter out normal (non-top) comments
        setNormalComments(comments);

        setDbError(false);
      } catch (err) {
        // Static builds have no API route; keep the discussion readable with the seed thread.
        console.warn("Comments API unavailable, showing seed thread.");
        setTopComment(seedComments.find((comment) => comment.isTopComment) ?? null);
        setNormalComments(seedComments);
        setDbError(false);
      } finally {
        setLoading(false);
      }
    };

    fetchComments();
  }, []);

  // Show the page shell immediately; comments load independently.
  if (!discussionContent || !generalInfoContent) {
    return <Loading />;
  }
  if (error || dbError) {
    return <ErrorMessage />;
  }

  return (
    <>
      {/* Fixed top bar for scrolling up or down quickly */}
      {!loading && (
        <FixedBar
          discussionContent={discussionContent}
          generalInfoContent={generalInfoContent}
          comments={normalComments}
          t={t}
          language={language}
        />
      )}
      <section className="with-top_header max-md:gap-4">
        {/* Page Header */}
        <DiscussionsHeader discussionContent={discussionContent} />
        {/*  Main content with comments and sidebar */}
        <div className="with-side-bar">
          {loading ? (
            <div className="main-container borded-container">
              <p role="status" className="text-text-secondary">
                {t.loadingComments}
              </p>
            </div>
          ) : (
            <CommentsSection
              discussionContent={discussionContent}
              generalInfoContent={generalInfoContent}
              topComment={topComment}
              normalComments={normalComments}
              t={t}
              language={language}
            />
          )}
          <DiscussionSideBar t={t} />
        </div>
      </section>
    </>
  );
};

export default DiscussionsPage;
