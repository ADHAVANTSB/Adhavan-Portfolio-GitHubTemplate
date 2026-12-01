"use client";

import React from "react";
import ContactForm from "@/components/ContactPage/ContactForm";
import ProfileBar from "@/components/ProfileBar/ProfileBar";
import Loading from "@/components/Loading/Loading";
import ErrorMessage from "@/components/ErrorMessage/ErrorMessage";

/**
 * Contact Page
 * Displays the contact form and profile bar with general info.
 */
const ContactPage = ({ generalInfoContent, error }) => {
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
      <h1 className="sr-only">Contact Adhavan T S B</h1>
      <ProfileBar generalInfo={generalInfoContent} />
      <ContactForm generalInfo={generalInfoContent} />
    </section>
  );
};

export default ContactPage;
