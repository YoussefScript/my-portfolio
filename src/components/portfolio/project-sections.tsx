import { contactLinks, projects, skillGroups } from "@/data/portfolio";
import type { Copy, Language } from "@/data/portfolio";
import type { SimpleIcon } from "simple-icons";
import {
    siBetterauth,
    siClerk,
    siGit,
    siGithub,
    siMongodb,
    siMongoose,
    siNestjs,
    siNextdotjs,
    siPostgresql,
    siPostman,
    siPrisma,
    siReact,
    siReactrouter,
    siShadcnui,
    siTailwindcss,
    siTanstack,
    siTypescript,
    siZod,
} from "simple-icons";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { SectionHeading } from "./profile-sections";

// Import only the brands used in the skills section so the bundle can tree-shake unused icons.
const toolIcons: Record<string, SimpleIcon> = {
    TypeScript: siTypescript,
    React: siReact,
    "React Router": siReactrouter,
    "Next.js": siNextdotjs,
    "Tailwind CSS": siTailwindcss,
    "Shadcn UI": siShadcnui,
    Zod: siZod,
    "TanStack Query": siTanstack,
    NestJS: siNestjs,
    "Better Auth": siBetterauth,
    Clerk: siClerk,
    PostgreSQL: siPostgresql,
    MongoDB: siMongodb,
    Prisma: siPrisma,
    Mongoose: siMongoose,
    Git: siGit,
    GitHub: siGithub,
    Postman: siPostman,
};

function ToolIcon({ name }: { name: string }) {
    const icon = toolIcons[name];

    // Zustand has no Simple Icons brand mark, so it gets a restrained text fallback.
    if (!icon) return <span className="tool-icon tool-icon-fallback" aria-hidden="true">Z</span>;

    return (
        <span className="tool-icon" aria-hidden="true" style={{ color: `#${icon.hex}` }}>
            <svg viewBox="0 0 24 24" focusable="false"><path d={icon.path} /></svg>
        </span>
    );
}

export function SkillsSection({
    copy,
    language,
}: {
    copy: Copy;
    language: Language;
}) {
    // Tool names and logos stay paired in portfolio data and this shared renderer.
    return (
        <section id="skills" className="content-section skills-section">
            <div className="shell">
                <SectionHeading
                    number="02"
                    label={copy.nav[2]}
                    title={copy.skills}
                />
                <div className="skill-groups">
                    {skillGroups.map((group, index) => (
                        <article className="skill-group" key={group.name}>
                            <div className="skill-group-head">
                                <span>0{index + 1}</span>
                                <h3>
                                    {language === "ar"
                                        ? group.nameAr
                                        : group.name}
                                </h3>
                            </div>
                            <div className="skill-list">
                                {group.items.map((skill) => (
                                    <span className="skill-pill" key={skill}>
                                        <ToolIcon name={skill} />
                                        {skill}<i>↗</i>
                                    </span>
                                ))}
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

/** A swipeable project screenshot carousel with a full-screen image viewer. */
function ProjectGallery({
    project,
    title,
    copy,
}: {
    project: (typeof projects)[number];
    title: string;
    copy: Copy;
}) {
    const [activeImage, setActiveImage] = useState(0);
    const [fullscreen, setFullscreen] = useState(false);
    const [closing, setClosing] = useState(false);
    const pointerStart = useRef<number | null>(null);
    const closeTimer = useRef<number | null>(null);
    const imageCount = project.screenshots.length;

    function openFullscreen() {
        if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
        setClosing(false);
        setFullscreen(true);
    }

    function closeFullscreen() {
        if (!fullscreen || closing) return;
        setClosing(true);
        closeTimer.current = window.setTimeout(() => {
            setFullscreen(false);
            setClosing(false);
            closeTimer.current = null;
        }, 280);
    }

    function stepImage(direction: -1 | 1) {
        setActiveImage((current) => (current + direction + imageCount) % imageCount);
    }

    useEffect(() => {
        if (!fullscreen) return;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") closeFullscreen();
            if (event.key === "ArrowLeft") {
                setActiveImage((current) => (current - 1 + imageCount) % imageCount);
            }
            if (event.key === "ArrowRight") {
                setActiveImage((current) => (current + 1) % imageCount);
            }
        };
        window.addEventListener("keydown", closeOnEscape);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", closeOnEscape);
        };
    }, [fullscreen, imageCount, closing]);

    useEffect(() => () => {
        if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    }, []);

    function finishSwipe(pointerX: number) {
        if (pointerStart.current === null) return;
        const distance = pointerX - pointerStart.current;
        if (Math.abs(distance) > 45) stepImage(distance > 0 ? -1 : 1);
        pointerStart.current = null;
    }

    const imageSource = encodeURI(project.screenshots[activeImage]);
    const altText = `${title} — ${copy.previewImage} ${activeImage + 1}`;

    return (
        <>
            <div
                className="project-gallery"
                onPointerDown={(event) => { pointerStart.current = event.clientX; }}
                onPointerUp={(event) => finishSwipe(event.clientX)}
                onPointerCancel={() => { pointerStart.current = null; }}
            >
                <div className="project-gallery-image">
                    <Image
                        src={imageSource}
                        alt={altText}
                        fill
                        sizes="(max-width: 650px) 90vw, 45vw"
                        quality={88}
                    />
                </div>
                <div className="gallery-topline">
                    <span>{copy.previewLabel}</span>
                    <span>{String(activeImage + 1).padStart(2, "0")} / {String(imageCount).padStart(2, "0")}</span>
                </div>
                {imageCount > 1 && (
                    <>
                        <button className="gallery-arrow gallery-previous" type="button" onClick={() => stepImage(-1)} aria-label={copy.previousImage}>‹</button>
                        <button className="gallery-arrow gallery-next" type="button" onClick={() => stepImage(1)} aria-label={copy.nextImage}>›</button>
                        <div className="gallery-dots" aria-label={copy.chooseImage}>
                            {project.screenshots.map((screenshot, index) => (
                                <button
                                    key={screenshot}
                                    type="button"
                                    className={index === activeImage ? "active" : ""}
                                    onClick={() => setActiveImage(index)}
                                    aria-label={`${copy.previewImage} ${index + 1}`}
                                    aria-current={index === activeImage ? "true" : undefined}
                                />
                            ))}
                        </div>
                    </>
                )}
                <button className="gallery-expand" type="button" onClick={openFullscreen} aria-label={`${copy.openPreview}: ${title}`} title={copy.openPreview}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m13-5v3a2 2 0 0 1-2 2h-3" /></svg>
                </button>
            </div>
            {fullscreen && typeof document !== "undefined" && createPortal((
                <div className={`project-lightbox${closing ? " is-closing" : ""}`} role="dialog" aria-modal="true" aria-label={`${copy.previewLabel}: ${title}`} onClick={closeFullscreen}>
                    <Image
                        className="lightbox-backdrop-image"
                        src={imageSource}
                        alt=""
                        fill
                        sizes="100vw"
                        unoptimized
                        aria-hidden="true"
                    />
                    <div className="lightbox-backdrop-shade" aria-hidden="true" />
                    <button className="lightbox-close" type="button" onClick={(event) => { event.stopPropagation(); closeFullscreen(); }} aria-label={copy.closePreview}>×</button>
                    <div className="lightbox-content" onClick={(event) => event.stopPropagation()}>
                        <div className="lightbox-image-wrap">
                            <Image src={imageSource} alt={altText} fill sizes="85vw" quality={100} unoptimized />
                            {imageCount > 1 && <>
                                <button className="gallery-arrow gallery-previous" type="button" onClick={() => stepImage(-1)} aria-label={copy.previousImage}>‹</button>
                                <button className="gallery-arrow gallery-next" type="button" onClick={() => stepImage(1)} aria-label={copy.nextImage}>›</button>
                            </>}
                        </div>
                        <div className="lightbox-caption"><strong>{title}</strong><span>{String(activeImage + 1).padStart(2, "0")} / {String(imageCount).padStart(2, "0")}</span></div>
                    </div>
                </div>
            ), document.body)}
        </>
    );
}

export function ProjectSection({
    copy,
    language,
}: {
    copy: Copy;
    language: Language;
}) {
    const [filter, setFilter] = useState<"All" | "Frontend" | "Full Stack">("All");
    const visibleProjects = projects.filter(
        (project) => filter === "All" || project.category === filter,
    );

    // Each entry comes from the central project list; link labels follow the active language.
    return (
        <section id="projects" className="content-section project-section">
            <div className="shell">
                <SectionHeading
                    number="03"
                    label={copy.nav[3]}
                    title={copy.projects}
                />
                <p className="section-note">{copy.projectHint}</p>
                <div className="project-filters" role="group" aria-label={copy.projectFiltersLabel}>
                    {(["All", "Frontend", "Full Stack"] as const).map((category) => (
                        <button
                            className={filter === category ? "selected" : ""}
                            key={category}
                            type="button"
                            aria-pressed={filter === category}
                            onClick={() => setFilter(category)}
                        >
                            {category === "All" ? copy.allProjects : copy.category[category]}
                            <span>{(category === "All" ? projects.length : projects.filter((project) => project.category === category).length).toString().padStart(2, "0")}</span>
                        </button>
                    ))}
                </div>
                <div className="projects-grid">
                    {visibleProjects.map((project, index) => (
                        <article
                            className={`project-card project-card-${index + 1}`}
                            key={project.title}
                        >
                            <ProjectGallery
                                project={project}
                                title={language === "ar" ? project.titleAr : project.title}
                                copy={copy}
                            />
                            <div className="project-card-top">
                                <span>
                                    0{index + 1} <i>—</i>{" "}
                                    {copy.category[project.category]}
                                </span>
                                <span className="project-mark" aria-hidden="true">
                                    ↗
                                </span>
                            </div>
                            <h3>
                                {language === "ar"
                                    ? project.titleAr
                                    : project.title}
                            </h3>
                            <p className="project-note">
                                {language === "ar"
                                    ? project.descriptionAr
                                    : project.description}
                            </p>
                            <div className="project-stack">
                                {project.technologies.map((technology) => (
                                    <span key={technology}>{technology}</span>
                                ))}
                            </div>
                            <div className="project-links">
                                <a
                                    href={project.demo}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    {copy.demo}<span>↗</span>
                                </a>
                                <a
                                    href={project.repository}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    {copy.repository}<span>↗</span>
                                </a>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

type ContactLink = (typeof contactLinks)[number];
type ContactIconName = ContactLink["icon"];

/** Small inline icons keep contact links crisp without another icon dependency. */
function ContactIcon({ name }: { name: ContactIconName }) {
    const paths = {
        mail: (
            <>
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m4 7 8 6 8-6" />
            </>
        ),
        linkedin: (
            <>
                <rect x="3" y="3" width="18" height="18" rx="3" />
                <path d="M7 10v7m0-10v.01M11 17v-4a3 3 0 0 1 6 0v4m-6-7v7" />
            </>
        ),
        github: (
            <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-1-2.7c3.3-.4 6.8-1.6 6.8-7.2a5.6 5.6 0 0 0-1.5-3.9 5.2 5.2 0 0 0-.1-3.9S18 0 15 2a13.5 13.5 0 0 0-7 0C5 0 3.8.4 3.8.4a5.2 5.2 0 0 0-.1 3.9 5.6 5.6 0 0 0-1.5 3.9c0 5.6 3.5 6.8 6.8 7.2a3.4 3.4 0 0 0-1 2.7V22" />
        ),
        whatsapp: (
            <>
                <path d="M20 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20l1.2-4.4A8.4 8.4 0 1 1 20 11.5Z" />
                <path d="M8 8c.4 2.8 2.2 4.6 5 5l1-1 2 1c-.4 1.7-1.3 2.3-2.7 2.1-3.7-.7-6.1-3.1-6.8-6.8-.2-1.4.4-2.3 2.1-2.7l1 2Z" />
            </>
        ),
    };

    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            {paths[name]}
        </svg>
    );
}

function ContactCopyButton({
    item,
    copy,
}: {
    item: ContactLink;
    copy: Copy;
}) {
    const [copied, setCopied] = useState(false);
    const [copyFailed, setCopyFailed] = useState(false);

    async function copyDetail() {
        // Clipboard writes require a secure context; report failures in the button tooltip.
        setCopyFailed(false);
        try {
            await navigator.clipboard.writeText(item.copyValue);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1800);
        } catch {
            setCopyFailed(true);
        }
    }

    return (
        <button
            className="contact-copy-button"
            type="button"
            onClick={copyDetail}
            title={copyFailed ? copy.copyFailed : copied ? copy.copied : copy.copyAction}
            aria-label={`${copyFailed ? copy.copyFailed : copied ? copy.copied : copy.copyAction}: ${item.label}`}
        >
            {copied ? (
                <span aria-hidden="true">✓</span>
            ) : (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="8" y="8" width="12" height="12" rx="2" />
                    <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" />
                </svg>
            )}
        </button>
    );
}

export function ContactSection({
    copy,
    language,
}: {
    copy: Copy;
    language: Language;
}) {
    return (
        <section id="contact" className="content-section contact-section">
            <div className="contact-orb" aria-hidden="true" />
            <div className="shell">
                <SectionHeading
                    number="04"
                    label={copy.nav[4]}
                    title={copy.contact}
                />
                <p className="contact-intro">{copy.contactText}</p>
                <div className="contact-grid">
                    {contactLinks.map((item, index) => (
                        <article
                            className={`contact-card contact-card-${item.icon}`}
                            key={item.label}
                        >
                            <a
                                className="contact-card-link"
                                href={item.href}
                                target={item.icon === "mail" ? undefined : "_blank"}
                                rel={item.icon === "mail" ? undefined : "noreferrer"}
                            >
                                <span className="contact-icon">
                                    <ContactIcon name={item.icon} />
                                </span>
                                <span className="contact-copy">
                                    <small>{item.label}</small>
                                    <strong>{item.value}</strong>
                                </span>
                                <span className="contact-arrow" aria-hidden="true">
                                    ↗
                                </span>
                                <span className="contact-index">0{index + 1}</span>
                            </a>
                            <ContactCopyButton item={item} copy={copy} />
                        </article>
                    ))}
                </div>
                <p className="contact-signoff">
                    {language === "ar"
                        ? "يسعدني أن أسمع منك."
                        : "A good conversation can start anywhere."}
                </p>
            </div>
        </section>
    );
}
