"use client";

import React from "react";
import ProfileBar from "@/components/ProfileBar/ProfileBar";
import Loading from "@/components/Loading/Loading";
import ErrorMessage from "@/components/ErrorMessage/ErrorMessage";
import DevQuizComponent from "@/components/DevQuizPage/DevQuizComponent";

/**
 * Dev Quiz Page
 * Displays the profile bar and interactive Dev Quiz component.
 */
const DevQuizPage = ({ generalInfoContent, error }) => {
  // Show error message if data fetching fails
  if (error) {
    return <ErrorMessage />;
  }

  // Show loading state if general info is not available
  if (!generalInfoContent) {
    return <Loading />;
  }

  return (
    <section className="with-profile-bar">
      <ProfileBar generalInfo={generalInfoContent} />
      <DevQuizComponent />
    </section>
  );
};

export default DevQuizPage;
