import { createFileRoute } from "@tanstack/react-router";
import Landing from "../components/landing/Landing.jsx";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nexable — AI Data Automation Platform" },
      { name: "description", content: "Connect, automate and scale your data workflows with AI agents, smart analytics and a visual workflow builder." },
      { property: "og:title", content: "Nexable — AI Data Automation Platform" },
      { property: "og:description", content: "Connect, automate and scale your data workflows with AI agents." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Landing,
});
