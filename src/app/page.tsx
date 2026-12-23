import { PortfolioApp } from "@/components/portfolio/portfolio-app";

// The root route stays small; the interactive portfolio shell owns the page sections.
export default function HomePage() {
    return <PortfolioApp />;
}
