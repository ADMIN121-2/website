import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://your-domain.vercel.app",
    },
    {
      url: "https://your-domain.vercel.app/cakes",
    },
    {
      url: "https://your-domain.vercel.app/menu",
    },
    {
      url: "https://your-domain.vercel.app/gallery",
    },
    {
      url: "https://your-domain.vercel.app/reviews",
    },
    {
      url: "https://your-domain.vercel.app/about",
    },
    {
      url: "https://your-domain.vercel.app/contact",
    },
  ];
}