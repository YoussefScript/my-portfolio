import { contactLinks, projects, skillGroups } from "@/data/portfolio";
import type { Copy, Language } from "@/data/portfolio";
import type { SimpleIcon } from "simple-icons";
import {
    siBetterauth,
    siGit,
    siGithub,
    siJavascript,
    siMongodb,
    siNestjs,
    siNextdotjs,
    siNodedotjs,
    siPostgresql,
    siPostman,
    siReact,
    siTailwindcss,
    siTanstack,
    siTypescript,
    siZod,
} from "simple-icons";
import { useState } from "react";
import { SectionHeading } from "./profile-sections";

// Import only the brands used in the skills section so the bundle can tree-shake unused icons.
const toolIcons: Record<string, SimpleIcon> = {
    JavaScript: siJavascript,
    TypeScript: siTypescript,
    React: siReact,
    "Next.js": siNextdotjs,
    "Tailwind CSS": siTailwindcss,
    Zod: siZod,
    "TanStack Query": siTanstack,
    "Node.js": siNodedotjs,
    NestJS: siNestjs,
    "Better Auth": siBetterauth,
    PostgreSQL: siPostgresql,
    MongoDB: siMongodb,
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

export function ProjectSection({
    copy,
    language,
}: {
    copy: Copy;
    language: Language;
}) {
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
                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <article
                            className={`project-card project-card-${index + 1}`}
                            key={project.title}
                        >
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
