
import type { MetadataRoute } from "next";

const BASE_URL = "https://theloanmitra.vercel.app";

const routes = [
  "/",
  "/about",
  "/who-we-serve",
  "/loan-services",
  "/personal-loan",
  "/business-loan",
  "/home-loan",
  "/loan-against-property",
  "/car-loan",
  "/education-loan",
  "/emi-calculator",
  "/loan-eligibility",
  "/documents-eligibility",
  "/blog",
  "/faqs",
  "/contact",
  "/privacy-policy",
  "/terms-and-conditions",
  "/disclaimer",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
  }));
}
