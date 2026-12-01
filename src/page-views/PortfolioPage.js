"use client";

import React from "react";
import ProfileBar from "@/components/ProfileBar/ProfileBar";
import PortfolioContainer from "@/components/PortfolioPage/PortfolioContainer";
import Loading from "@/components/Loading/Loading";
import ErrorMessage from "@/components/ErrorMessage/ErrorMessage";

/**
 * Portfolio Page
 * Displays the profile bar and portfolio projects.
 */
const PortfolioPage = ({ portfolioContent, generalInfoContent, error }) => {
  // Show loading state while data is being fetched
  if (!portfolioContent || !generalInfoContent) {
    return <Loading />;
  }

  // Show error message if fetching fails
  if (error) {
    return <ErrorMessage />;
  }

  return (
    <section className="with-profile-bar max-md:!gap-0">
      <h1 className="sr-only">Portfolio</h1>
      <ProfileBar generalInfo={generalInfoContent} />
      <PortfolioContainer portfolio={portfolioContent} />
    </section>
  );
};

export default PortfolioPage;
