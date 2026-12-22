"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { annotate } from "rough-notation";
import type { RoughAnnotation, RoughPadding } from "rough-notation/lib/model";
import { cn } from "@/lib/utils";

type AnnotationType = "circle" | "underline" | "highlight";

interface AnnotationProps {
  children: ReactNode;
  type: AnnotationType;
  /** CSS custom property name, e.g. "--red-pen" or "--highlighter-swipe". */
  colorVar?: string;
  strokeWidth?: number;
  padding?: RoughPadding;
  iterations?: number;
  multiline?: boolean;
  animationDuration?: number;
  className?: string;
}

function defaultColorVar(type: AnnotationType): string {
  if (type === "circle") return "--red-pen";
  if (type === "highlight") return "--highlighter-swipe";
  return "--highlighter";
}

function defaultPadding(type: AnnotationType): RoughPadding {
  if (type === "circle") return [3, 8, 3, 8];
  if (type === "highlight") return [2, 3, 2, 3];
  return [0, 0, 2, 0];
}

function resolveColor(colorVar: string): string {
  const trimmed = colorVar.trim();
  const varName = trimmed.startsWith("var(")
    ? trimmed.slice(4, -1).split(",")[0].trim()
    : trimmed;

  const resolved = getComputedStyle(document.documentElement)
    .getPropertyValue(varName)
    .trim();

  if (resolved) return resolved;
  return varName.startsWith("--") ? `var(${varName})` : varName;
}

function parsePaddingKey(
  paddingKey: string,
  type: AnnotationType,
): RoughPadding {
  if (!paddingKey) return defaultPadding(type);
  const parts = paddingKey.split(",").map(Number);
  if (parts.length === 1) return parts[0];
  if (parts.length === 2) return [parts[0], parts[1]];
  if (parts.length === 4) return [parts[0], parts[1], parts[2], parts[3]];
  return defaultPadding(type);
}

export function Annotation({
  children,
  type,
  colorVar,
  strokeWidth,
  padding,
  iterations = 2,
  multiline = false,
  animationDuration = 650,
  className,
}: AnnotationProps) {
  const targetRef = useRef<HTMLSpanElement | null>(null);
  const resolvedColorVar = colorVar ?? defaultColorVar(type);
  const paddingKey = Array.isArray(padding)
    ? padding.join(",")
    : padding === undefined
      ? ""
      : String(padding);

  useEffect(() => {
    const el = targetRef.current;
    if (!el) return;

    let cancelled = false;
    let annotation: RoughAnnotation | undefined;
    let intersectionObserver: IntersectionObserver | undefined;
    let themeObserver: MutationObserver | undefined;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (annotation) {
        annotation.animate = !event.matches;
      }
    };

    motionQuery.addEventListener("change", handleMotionChange);

    const init = async () => {
      if ("fonts" in document && document.fonts?.ready) {
        try {
          await document.fonts.ready;
        } catch {
          // Proceed even if font readiness fails.
        }
      }

      if (cancelled || !el.parentElement) return;

      const prefersReduced = motionQuery.matches;

      annotation = annotate(el, {
        type,
        color: resolveColor(resolvedColorVar),
        strokeWidth: strokeWidth ?? (type === "circle" ? 2 : 2.5),
        padding: parsePaddingKey(paddingKey, type),
        iterations,
        multiline,
        animationDuration,
        animate: !prefersReduced,
      });

      // Mark the generated decorative SVG as hidden from assistive tech.
      const svg =
        type === "highlight"
          ? el.previousElementSibling
          : el.nextElementSibling;
      if (svg?.classList.contains("rough-annotation")) {
        svg.setAttribute("aria-hidden", "true");
        svg.setAttribute("focusable", "false");
      }

      themeObserver = new MutationObserver(() => {
        if (!annotation) return;
        annotation.color = resolveColor(resolvedColorVar);
      });
      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class"],
      });

      if (prefersReduced || !("IntersectionObserver" in window)) {
        annotation.show();
        return;
      }

      intersectionObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            annotation?.show();
            intersectionObserver?.disconnect();
            intersectionObserver = undefined;
          }
        },
        { threshold: 0.25 },
      );

      intersectionObserver.observe(el);
    };

    void init();

    return () => {
      cancelled = true;
      motionQuery.removeEventListener("change", handleMotionChange);
      intersectionObserver?.disconnect();
      themeObserver?.disconnect();
      annotation?.remove();
    };
  }, [
    animationDuration,
    iterations,
    multiline,
    paddingKey,
    resolvedColorVar,
    strokeWidth,
    type,
  ]);

  return (
    <span
      className={cn(
        "relative inline",
        type === "highlight" && "isolate",
        className,
      )}
    >
      <span
        ref={targetRef}
        className={cn(type === "highlight" && "relative z-[1]")}
      >
        {children}
      </span>
    </span>
  );
}
