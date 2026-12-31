import Image from "next/image";
import { startTransition, useEffect, useState } from "react";
import { experiences, type Copy, type Language } from "@/data/portfolio";

type SectionHeadingProps = {
    number: string;
    label: string;
    title: string;
};

// Shared numbered heading keeps the section hierarchy visually consistent.
export function SectionHeading({ number, label, title }: SectionHeadingProps) {
    return (
        <div className="section-head">
            <div>
                <span>{number} / 04</span>
                <span>{label}</span>
            </div>
            <h2>
                {title}<span>.</span>
            </h2>
        </div>
    );
}

type HeroSectionProps = {
    copy: Copy;
};

export function HeroSection({ copy }: HeroSectionProps) {
    return (
        <section className="hero section" id="home">
            <div className="hero-grid" aria-hidden="true" />
            <div className="hero-glow" aria-hidden="true" />
            <div className="hero-layout shell">
                <div className="hero-copy">
                    <h1>
                        {copy.hello} <span>{copy.name}</span>
                    </h1>
                    <div className="role-line">
                        <span className="role-mark">✳</span>
                        <span className="role-text">{copy.role}</span>
                    </div>
                    <p className="hero-intro">{copy.intro}</p>
                    <div className="hero-ctas">
                        <a className="button primary" href="#projects">
                            {copy.work}<span>↗</span>
                        </a>
                        <a className="button secondary" href="#contact">
                            {copy.talk}<span>↗</span>
                        </a>
                    </div>
                </div>

                <div className="portrait-stage">
                    <div className="portrait-orbit orbit-one" />
                    <div className="portrait-orbit orbit-two" />
                    <div className="portrait-card">
                        {/* unoptimized serves public/img.jpg as-is to avoid a quality/format conversion. */}
                        <Image
                            src="/img.jpg"
                            alt="Youssef Beshay"
                            fill
                            priority
                            quality={100}
                            unoptimized
                            sizes="(max-width: 760px) 75vw, 420px"
                            className="portrait"
                        />
                    </div>
                </div>
            </div>
            <a className="scroll-cue" href="#about">
                <span className="scroll-bar" />
                {copy.scroll}
            </a>
        </section>
    );
}

function formatExperienceDuration(start: Date, end: Date, isArabic: boolean, useLocalEndMonth = false) {
    const endYear = useLocalEndMonth ? end.getFullYear() : end.getUTCFullYear();
    const endMonth = useLocalEndMonth ? end.getMonth() : end.getUTCMonth();
    const months = Math.max(
        1,
        (endYear - start.getUTCFullYear()) * 12 +
            endMonth - start.getUTCMonth() +
            1,
    );
    const number = (value: number) => new Intl.NumberFormat(isArabic ? "ar" : "en", { maximumFractionDigits: 1 }).format(value);

    if (months < 12) {
        const monthLabel = isArabic
            ? months === 1 ? "شهر" : months === 2 ? "شهران" : "أشهر"
            : months === 1 ? "mo" : "mos";
        return `${number(months)} ${monthLabel}`;
    }

    const years = Math.floor(months / 6) / 2;
    const yearLabel = isArabic
        ? years === 1 ? "سنة" : years === 2 ? "سنتان" : "سنوات"
        : years === 1 ? "yr" : "yrs";
    return `${number(years)} ${yearLabel}`;
}
export function AboutSection({ copy, language }: { copy: Copy; language: Language }) {
    const [currentDate, setCurrentDate] = useState<Date | null>(null);

    useEffect(() => {
        let timer: number;
        const scheduleNextMonth = () => {
            const now = new Date();
            const nextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);
            timer = window.setTimeout(() => {
                startTransition(() => setCurrentDate(new Date()));
                scheduleNextMonth();
            }, nextMonth.getTime() - now.getTime() + 50);
        };

        startTransition(() => setCurrentDate(new Date()));
        scheduleNextMonth();
        return () => window.clearTimeout(timer);
    }, []);
    // The About paragraph and metrics sit beside the work experience timeline.
    return (
        <section id="about" className="content-section about-section">
            <div className="shell">
                <SectionHeading
                    number="01"
                    label={copy.nav[1]}
                    title={copy.about}
                />
                <div className="about-layout">
                    <div className="about-profile">
                        <p className="about-copy">{copy.aboutText}</p>
                        <dl className="about-stats" aria-label={copy.statsLabel}>
                            <div className="about-stat">
                                <dt>2+</dt>
                                <dd>{copy.yearsExperienceLabel}</dd>
                            </div>
                            <div className="about-stat">
                                <dt>6+</dt>
                                <dd>{copy.projectsCompletedLabel}</dd>
                            </div>
                        </dl>
                    </div>
                    <div className="experience-list">
                        {experiences.map((experience) => {
                            const isArabic = language === "ar";
                            const start = new Date(`${experience.startMonth}-01T00:00:00Z`);
                            const endMonth = experience.endMonth
                                ? new Date(`${experience.endMonth}-01T00:00:00Z`)
                                : null;
                            const end = endMonth ?? currentDate;
                            const duration = end
                                ? formatExperienceDuration(start, end, isArabic, !endMonth)
                                : null;
                            const dateFormat = new Intl.DateTimeFormat(isArabic ? "ar" : "en-US", { month: "short", year: "numeric", timeZone: "UTC" });
                            const period = `${dateFormat.format(start)} – ${endMonth ? dateFormat.format(endMonth) : isArabic ? "الآن" : "Present"}`;

                            return (
                                <article className="experience-timeline" key={`${experience.organization}-${experience.startMonth}`}>
                                    <span className="experience-company-logo" aria-hidden="true">
                                        {experience.logo === "webnabt" ? (
                                            <Image src="/webnabt_logo.jpg" alt="" width={42} height={42} />
                                        ) : (
                                            <svg viewBox="0 0 24 24"><path d="M4 8h16a2 2 0 0 1 2 2v9H2v-9a2 2 0 0 1 2-2Zm4 0V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m-14 5h20m-13 0v2h6v-2" /></svg>
                                        )}
                                    </span>
                                    <div className="experience-timeline-copy">
                                        <div className="experience-role-row">
    <h3>{isArabic ? experience.roleAr : experience.role}</h3>
    {!experience.endMonth && (
        <span className="experience-present">{isArabic ? "حاليًا" : "Present"}</span>
    )}
</div>
                                        <p className="experience-company">{isArabic ? experience.organizationAr : experience.organization}</p>
                                        <p className="experience-period">{period}{duration && ` · ${duration}`}</p>
                                        {(isArabic ? experience.descriptionAr : experience.description) && (
                                            <p>{isArabic ? experience.descriptionAr : experience.description}</p>
                                        )}
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
