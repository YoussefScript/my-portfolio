import Image from "next/image";
import type { Copy } from "@/data/portfolio";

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

export function AboutSection({ copy }: { copy: Copy }) {
    // The paragraph carries profile details; the adjacent single timeline entry shows current freelance work.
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
                    <article className="experience-timeline">
                        <span className="experience-timeline-marker" aria-hidden="true" />
                        <div className="experience-timeline-copy">
                            <h3>{copy.experienceRole}</h3>
                            <p className="experience-company">{copy.experienceStatus}</p>
                            <p className="experience-period">{copy.experiencePeriod}</p>
                            <p>{copy.experienceDescription}</p>
                        </div>
                    </article>
                </div>
            </div>
        </section>
    );
}
