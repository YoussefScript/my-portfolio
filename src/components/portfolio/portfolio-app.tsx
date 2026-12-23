"use client";

import { useEffect, useState } from "react";
import { content, type Language } from "@/data/portfolio";
import {
    ContactSection,
    ProjectSection,
    SkillsSection,
} from "./project-sections";
import {
    AboutSection,
    HeroSection,
} from "./profile-sections";

// Keep this order aligned with the translated navigation labels in portfolio data.
const sectionIds = [
    "home",
    "about",
    "skills",
    "projects",
    "contact",
];

/** Keep site preferences and scroll state here; page sections stay presentational. */
export function PortfolioApp() {
    const [language, setLanguage] = useState<Language>("en");
    const [activeSection, setActiveSection] = useState("home");
    const [progress, setProgress] = useState(0);
    const [showTop, setShowTop] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [welcomePhase, setWelcomePhase] = useState<"show" | "fade" | "gone">("show");
    const copy = content[language];

    // Restore the language preference and track scroll progress/active navigation.
    useEffect(() => {
        const savedLanguage = localStorage.getItem("yb-language");

        if (savedLanguage === "ar" || savedLanguage === "en") {
            queueMicrotask(() => setLanguage(savedLanguage));
        }

        const updateScrollState = () => {
            const scrollable = document.documentElement.scrollHeight - innerHeight;
            setProgress(scrollable > 0 ? scrollY / scrollable : 0);
            setShowTop(scrollY > 500);

            const current = sectionIds
                .filter((id) => {
                    const section = document.getElementById(id);
                    return section
                        ? section.getBoundingClientRect().top < innerHeight * 0.4
                        : false;
                })
                .at(-1);

            if (current) setActiveSection(current);
        };

        addEventListener("scroll", updateScrollState, { passive: true });
        updateScrollState();

        return () => {
            removeEventListener("scroll", updateScrollState);
        };
    }, []);

    // Sync the selected language to document metadata so screen readers get the right direction.
    useEffect(() => {
        document.documentElement.lang = language;
        document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
        localStorage.setItem("yb-language", language);
    }, [language]);

    // Show the welcome screen briefly, then let CSS fade it out before unmounting.
    useEffect(() => {
        const fadeTimer = setTimeout(() => setWelcomePhase("fade"), 1700);
        const hideTimer = setTimeout(() => setWelcomePhase("gone"), 2700);
        return () => {
            clearTimeout(fadeTimer);
            clearTimeout(hideTimer);
        };
    }, []);

    return (
        <main className="site">
            <div
                className="scroll-progress"
                style={{ transform: `scaleX(${progress})` }}
            />
            <header className="nav-wrap">
                <nav className="nav shell" aria-label="Main navigation">
                    <a
                        className="brand"
                        href="#home"
                        aria-label="Youssef Beshay home"
                    >
                        Youssef Beshay
                    </a>
                    <div className={`nav-links${menuOpen ? " open" : ""}`}>
                        {copy.nav.map((label, index) => {
                            const id = sectionIds[index];

                            return (
                                <a
                                    key={id}
                                    className={
                                        activeSection === id ? "active" : ""
                                    }
                                    href={`#${id}`}
                                    onClick={() => setMenuOpen(false)}
                                >
                                    {label}
                                </a>
                            );
                        })}
                    </div>
                    <div className="nav-actions">
                        <button
                            className="plain-btn lang-btn"
                            onClick={() =>
                                setLanguage(language === "en" ? "ar" : "en")
                            }
                            aria-label={
                                language === "en"
                                    ? "Switch to Arabic"
                                    : "Switch to English"
                            }
                        >
                            <span className={language === "ar" ? "selected" : ""}>AR</span>
                            <i>/</i>
                            <span className={language === "en" ? "selected" : ""}>EN</span>
                        </button>
                        <button
                            className="menu-btn"
                            aria-expanded={menuOpen}
                            aria-label="Toggle navigation"
                            onClick={() => setMenuOpen(!menuOpen)}
                        >
                            <span />
                            <span />
                        </button>
                    </div>
                </nav>
            </header>

            {/* Section content is split into focused components; this shell handles shared state. */}
            <HeroSection copy={copy} />
            <AboutSection copy={copy} />
            <SkillsSection copy={copy} language={language} />
            <ProjectSection copy={copy} language={language} />
            <ContactSection copy={copy} language={language} />

            <footer className="footer">
                <div className="shell">
                    <div className="footer-bottom">{copy.footer}</div>
                </div>
            </footer>

            {showTop && (
                <button
                    className="to-top"
                    onClick={() => scrollTo({ top: 0, behavior: "smooth" })}
                    aria-label={copy.top}
                >
                    ↑
                </button>
            )}
            {welcomePhase !== "gone" && (
                <div
                    className={`welcome-screen${welcomePhase === "fade" ? " is-fading" : ""}`}
                    role="status"
                    aria-live="polite"
                >
                    <span className="welcome-mark">✳</span>
                    <p>{copy.welcome}</p>
                    <span className="welcome-rule" />
                </div>
            )}
        </main>
    );
}
