import { createClient } from "contentful";
import { localContent, localProjects, localWritings } from "@/data/localContent";

const space = process.env.CONTENTFUL_SPACE_ID;
const accessToken = process.env.CONTENTFUL_ACCESS_TOKEN;
const environment = process.env.CONTENTFUL_ENVIRONMENT || "master";

const cmsEnabled = Boolean(space && accessToken);
const client = cmsEnabled
  ? createClient({ space, accessToken, environment })
  : null;

const localeFor = (lang) => (lang === "it" ? "it-IT" : "en-US");

const ok = (data) => ({ data, error: null });

async function fetchSingleton(contentType, lang) {
  if (!client) return ok(localContent[contentType]);

  try {
    const entries = await client.getEntries({
      content_type: contentType,
      limit: 1,
      locale: localeFor(lang),
      include: 10,
    });
    return ok(entries.items[0]?.fields ?? null);
  } catch (error) {
    console.error(`Contentful ${contentType} request failed`, error);
    return { data: null, error: error.message || "CMS request failed" };
  }
}

export const fetchGeneralInfoContent = (lang = "en") =>
  fetchSingleton("generalInfo", lang);

export const fetchWelcomeContent = (lang = "en") =>
  fetchSingleton("welcomePage", lang);

export const fetchPortfolioContent = (lang = "en") =>
  fetchSingleton("portfolioPage", lang);

export const fetchWritingsContent = (lang = "en") =>
  fetchSingleton("writingPage", lang);

export const fetchDiscussionContent = (lang = "en") =>
  fetchSingleton("discussionPage", lang);

export const fetchManuPilotContent = (lang = "en") =>
  fetchSingleton("manuPilotPage", lang);

export async function fetchProject(slug, lang = "en") {
  if (!client) {
    const project = localProjects.find((item) => item.projectSlug === slug);
    return project
      ? ok(project)
      : { data: null, error: `Project not found: ${slug}` };
  }

  try {
    const entries = await client.getEntries({
      content_type: "project",
      "fields.projectSlug": slug,
      limit: 1,
      locale: localeFor(lang),
      include: 10,
    });
    return entries.items[0]
      ? ok(entries.items[0].fields)
      : { data: null, error: `Project not found: ${slug}` };
  } catch (error) {
    console.error(`Contentful project request failed for ${slug}`, error);
    return { data: null, error: error.message || "CMS request failed" };
  }
}

export async function fetchProjectSlugs() {
  if (!client) return ok(localProjects.map((item) => item.projectSlug));

  try {
    const entries = await client.getEntries({
      content_type: "project",
      select: "fields.projectSlug",
      limit: 1000,
    });
    return ok(
      entries.items
        .map((item) => item.fields.projectSlug)
        .filter(Boolean)
    );
  } catch (error) {
    console.error("Contentful project slug request failed", error);
    return { data: null, error: error.message || "CMS request failed" };
  }
}

export async function fetchBlogPost(slug, lang = "en") {
  if (!client) {
    const post = localWritings.find((item) => item.postSlug === slug);
    return post
      ? ok(post)
      : { data: null, error: `Blog post not found: ${slug}` };
  }

  try {
    const entries = await client.getEntries({
      content_type: "blogPost",
      "fields.postSlug": slug,
      limit: 1,
      locale: localeFor(lang),
      include: 10,
    });
    return entries.items[0]
      ? ok(entries.items[0].fields)
      : { data: null, error: `Blog post not found: ${slug}` };
  } catch (error) {
    console.error(`Contentful blog post request failed for ${slug}`, error);
    return { data: null, error: error.message || "CMS request failed" };
  }
}

export async function fetchBlogPostSlugs() {
  if (!client) return ok(localWritings.map((item) => item.postSlug));

  try {
    const entries = await client.getEntries({
      content_type: "blogPost",
      select: "fields.postSlug",
      limit: 1000,
    });
    return ok(
      entries.items.map((item) => item.fields.postSlug).filter(Boolean)
    );
  } catch (error) {
    console.error("Contentful blog slug request failed", error);
    return { data: null, error: error.message || "CMS request failed" };
  }
}
