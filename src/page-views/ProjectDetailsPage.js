"use client";

import React from "react";
import Loading from "@/components/Loading/Loading";
import ProjectTopSection from "@/components/ProjectDetailsPage/ProjectTopSection";
import ProjectContentContainer from "@/components/ProjectDetailsPage/ProjectContentContainer";
import ProjectSideBar from "@/components/ProjectDetailsPage/ProjectSideBar";
import ErrorMessage from "@/components/ErrorMessage/ErrorMessage";
import { useLanguage } from "@/context/LanguageContext";
import projectDetailsTranslation from "@/translations/projectDetails";

/**
 * Project Details Page
 * Displays details of a project, including top section, content, and sidebar.
 */
const ProjectDetailsPage = ({ project, error }) => {
  // translation
  const { language } = useLanguage();
  const t = projectDetailsTranslation[language];

  if (error) {
    return <ErrorMessage />;
  }

  if (!project) {
    return <Loading />;
  }

  return (
    <div className="w-full center flex-col md:pt-10 md:pb-8 md:px-6">
      <ProjectTopSection project={project} isClient t={t} />
      <div className="w-full max-w-[1216px] flex justify-center max-[850px]:flex-col-reverse gap-6 mt-6 z-50">
        <ProjectContentContainer project={project} t={t} />
        <ProjectSideBar project={project} t={t} language={language} />
      </div>
    </div>
  );
};

export default ProjectDetailsPage;
