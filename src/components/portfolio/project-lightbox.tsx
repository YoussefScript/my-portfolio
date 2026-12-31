"use client";

import Image from "next/image";
import { createPortal } from "react-dom";
import { useEffect, useRef, type RefObject } from "react";
import type { Copy } from "@/data/portfolio";

type ProjectLightboxProps = {
    title: string;
    imageSource: string;
    altText: string;
    activeImage: number;
    imageCount: number;
    copy: Copy;
    closing: boolean;
    onClose: () => void;
    onStepImage: (direction: -1 | 1) => void;
    returnFocusRef: RefObject<HTMLButtonElement | null>;
};

export default function ProjectLightbox({
    title,
    imageSource,
    altText,
    activeImage,
    imageCount,
    copy,
    closing,
    onClose,
    onStepImage,
    returnFocusRef,
}: ProjectLightboxProps) {
    const dialogRef = useRef<HTMLDivElement>(null);
    const closeButtonRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        const returnFocusTarget = returnFocusRef.current;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        closeButtonRef.current?.focus();

        return () => {
            document.body.style.overflow = previousOverflow;
            returnFocusTarget?.focus();
        };
    }, [returnFocusRef]);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                event.preventDefault();
                onClose();
                return;
            }
            if (event.key === "ArrowLeft") {
                event.preventDefault();
                onStepImage(-1);
                return;
            }
            if (event.key === "ArrowRight") {
                event.preventDefault();
                onStepImage(1);
                return;
            }
            if (event.key !== "Tab") return;

            const dialog = dialogRef.current;
            if (!dialog) return;
            const focusable = dialog.querySelectorAll<HTMLElement>(
                'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
            );
            const first = focusable.item(0);
            const last = focusable.item(focusable.length - 1);

            if (!first || !last) {
                event.preventDefault();
                dialog.focus();
            } else if (event.shiftKey && (document.activeElement === first || document.activeElement === dialog || !dialog.contains(document.activeElement))) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && (document.activeElement === last || document.activeElement === dialog || !dialog.contains(document.activeElement))) {
                event.preventDefault();
                first.focus();
            }
        };

        document.addEventListener("keydown", handleKeyDown);
        return () => {
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [imageCount, onClose, onStepImage]);

    if (typeof document === "undefined") return null;

    return createPortal(
        <div
            ref={dialogRef}
            className={`project-lightbox${closing ? " is-closing" : ""}`}
            role="dialog"
            aria-modal="true"
            aria-label={`${copy.previewLabel}: ${title}`}
            tabIndex={-1}
            onClick={onClose}
        >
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
            <button
                ref={closeButtonRef}
                className="lightbox-close"
                type="button"
                onClick={(event) => {
                    event.stopPropagation();
                    onClose();
                }}
                aria-label={copy.closePreview}
            >
                ×
            </button>
            <div className="lightbox-content" onClick={(event) => event.stopPropagation()}>
                <div className="lightbox-image-wrap">
                    <Image src={imageSource} alt={altText} fill sizes="85vw" quality={100} unoptimized />
                    {imageCount > 1 && <>
                        <button className="gallery-arrow gallery-previous" type="button" onClick={() => onStepImage(-1)} aria-label={copy.previousImage}>‹</button>
                        <button className="gallery-arrow gallery-next" type="button" onClick={() => onStepImage(1)} aria-label={copy.nextImage}>›</button>
                    </>}
                </div>
                <div className="lightbox-caption">
                    <strong>{title}</strong>
                    <span>{String(activeImage + 1).padStart(2, "0")} / {String(imageCount).padStart(2, "0")}</span>
                </div>
            </div>
        </div>,
        document.body,
    );
}
