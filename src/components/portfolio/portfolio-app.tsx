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
    const [theme, setTheme] = useState<"dark" | "light">("dark");
    const [copyrightYear, setCopyrightYear] = useState<number | null>(null);
    const [activeSection, setActiveSection] = useState("home");
    const [progress, setProgress] = useState(0);
    const [showTop, setShowTop] = useState(false);
    const [welcomePhase, setWelcomePhase] = useState<"show" | "fade" | "gone">("show");
    const copy = content[language];

    // Resolve the current copyright year in the browser to keep prerender output stable.
    useEffect(() => {
        queueMicrotask(() => setCopyrightYear(new Date().getFullYear()));
    }, []);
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

    // Restore and persist the selected color theme; dark is the default.
    useEffect(() => {
        const savedTheme = localStorage.getItem("yb-theme");
        if (savedTheme === "light") queueMicrotask(() => setTheme("light"));
    }, []);

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
        localStorage.setItem("yb-theme", theme);
    }, [theme]);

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
                    <div className="nav-links">
                        {copy.nav.map((label, index) => {
                            const id = sectionIds[index];

                            return (
                                <a
                                    key={id}
                                    className={
                                        activeSection === id ? "active" : ""
                                    }
                                    aria-current={
                                        activeSection === id ? "location" : undefined
                                    }
                                    href={`#${id}`}
                                >
                                    <NavIcon section={id} />
                                    {label}
                                </a>
                            );
                        })}
                    </div>
                    <div className="nav-actions">
                        <button
                            className="plain-btn theme-toggle"
                            type="button"
                            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                            aria-label={
                                theme === "dark"
                                    ? language === "ar" ? "التبديل إلى الوضع الفاتح" : "Switch to light mode"
                                    : language === "ar" ? "التبديل إلى الوضع الداكن" : "Switch to dark mode"
                            }
                            aria-pressed={theme === "light"}
                            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
                        >
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                {theme === "dark" ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></> : <path d="M20.2 15.6A8.5 8.5 0 0 1 8.4 3.8 8.5 8.5 0 1 0 20.2 15.6Z" />}
                            </svg>
                        </button>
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
                    </div>
                </nav>
            </header>

            {/* Section content is split into focused components; this shell handles shared state. */}
            <HeroSection copy={copy} />
            <AboutSection copy={copy} language={language} />
            <SkillsSection copy={copy} language={language} />
            <ProjectSection copy={copy} language={language} />
            <ContactSection copy={copy} language={language} />

            <footer className="footer">
                <div className="shell">
                    <div className="footer-bottom">©{copyrightYear ? ` ${new Intl.NumberFormat(language === "ar" ? "ar" : "en", { useGrouping: false }).format(copyrightYear)}` : ""} {copy.footer}</div>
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
                    <div className="welcome-fireworks" aria-hidden="true" />
                    <span className="welcome-mark">✳</span>
                    <p>{copy.welcome}</p>
                    <span className="welcome-rule" />
                </div>
            )}
        </main>
    );
}

/** Compact SVGs appear in the mobile dock; desktop links keep their existing text-only layout. */
function NavIcon({ section }: { section: string }) {
    const icons = {
        home: <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z" />,
        about: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
        skills: <><path d="m8 8-4 4 4 4m8-8 4 4-4 4m-2-9-4 10" /></>,
        projects: <><path d="M3 7.5A1.5 1.5 0 0 1 4.5 6H10l2 2h7.5A1.5 1.5 0 0 1 21 9.5v8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5Z" /></>,
        contact: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
    } as const;

    return (
        <svg className="nav-link-icon" viewBox="0 0 24 24" aria-hidden="true">
            {icons[section as keyof typeof icons]}
        </svg>
    );
}
