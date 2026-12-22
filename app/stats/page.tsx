import type { Metadata } from "next";
import { StatsBoard } from "@/components/stats-board";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Live stats: Docker pulls, downloads, traffic — XuXuClassMate",
  description:
    "The numbers behind this site, broken down: Docker pulls by image, ClawHub downloads by skill, API calls by endpoint, page views by day, and where each comes from.",
  path: "/stats",
});

export default function StatsPage() {
  return <StatsBoard />;
}
