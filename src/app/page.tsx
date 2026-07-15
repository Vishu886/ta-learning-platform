import type { Metadata } from "next";
import { HomeView } from "@/features/home/components/home-view";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: {
    absolute: `${siteConfig.author} · ${siteConfig.role}`,
  },
  description: siteConfig.tagline,
};

export default function HomePage() {
  return <HomeView />;
}
