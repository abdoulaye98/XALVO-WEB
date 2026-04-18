"use client";

import Image from "next/image";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import type { WorkFolder, WorkProject } from "@/data/workPortfolio";
import { WorkIntroHero } from "@/components/work/WorkIntroHero";

function FolderGlyph({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden
    >
      <path
        d="M6 14h10l2.5 3H34a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V16a2 2 0 012-2z"
        stroke="currentColor"
        strokeWidth="1.5"
        className="text-white/58"
      />
      <path
        d="M6 14V11a2 2 0 012-2h7.2l2.5 3"
        stroke="currentColor"
        strokeWidth="1.5"
        className="text-[color:var(--x-accent)]"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PreviewStack({
  projects,
  reduceMotion,
}: {
  projects: WorkProject[];
  reduceMotion: boolean;
}) {
  const n = projects.length;
  const mid = (n - 1) / 2;

  return (
    <div
      className="pointer-events-none relative mx-auto flex h-[108px] w-full max-w-[220px] items-end justify-center md:h-[128px] md:max-w-[260px]"
      aria-hidden
    >
      {projects.map((p, i) => {
        const offset = (i - mid) * 10;
        const rot = (i - mid) * 7;
        return (
          <div
            key={p.slug}
            className="absolute bottom-0 aspect-[16/10] w-[min(132px,42vw)] overflow-hidden rounded-[10px] bg-black shadow-[0_18px_55px_rgba(0,0,0,0.62)] md:w-[148px]"
            style={{
              transform: `translateX(${offset}px) rotate(${rot}deg)`,
              zIndex: n - i,
              transition: reduceMotion ? undefined : "transform 0.35s var(--x-ease-luxury, cubic-bezier(0.16,1,0.3,1))",
            }}
          >
            <Image src={p.image} alt="" fill className="object-cover" sizes="(max-width: 768px) 42vw, 148px" />
          </div>
        );
      })}
    </div>
  );
}

function FolderCard({
  folder,
  locale,
  folderTitle,
}: {
  folder: WorkFolder;
  locale: string;
  folderTitle: string;
}) {
  const t = useTranslations("workPage");
  const tProj = useTranslations("home.latestProjects");
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <article
      className="group relative flex flex-col overflow-visible rounded-[var(--x-r-lg)] border border-white/[0.22] bg-white/[0.13] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.50)] backdrop-blur-xl transition-[background-color,border-color,box-shadow,transform] duration-300 hover:border-white/[0.22] hover:bg-white/[0.17] hover:shadow-[0_24px_80px_rgba(0,0,0,0.58)] md:p-6"
    >
      {/* Hover preview — desktop: reveal on group hover; mobile: always visible strip */}
      <div
        className={
          reduceMotion
            ? "mb-5"
            : "mb-4 md:mb-5 md:opacity-0 md:transition-opacity md:duration-300 md:group-hover:opacity-100"
        }
      >
        <PreviewStack projects={folder.projects} reduceMotion={reduceMotion} />
      </div>

      <div className="flex items-start gap-3 pb-4">
        <FolderGlyph className="shrink-0 opacity-90" />
        <div className="min-w-0 flex-1">
          <h2 className="text-lg font-semibold tracking-tight text-white md:text-xl">{folderTitle}</h2>
        </div>
      </div>

      <ul className="mt-4 flex flex-col gap-2">
        {folder.projects.map((p) => {
          const title = tProj(`${p.copyKey}.title`);
          const href = `/${locale}/work/${p.slug}`;
          return (
            <li key={p.slug}>
              {p.hasFullCaseStudy ? (
                <Link
                  href={href}
                  className="group/link flex items-center gap-3 rounded-[var(--x-r-md)] border border-white/[0.22] bg-white/[0.10] p-3 shadow-[0_10px_34px_rgba(0,0,0,0.22)] backdrop-blur-md transition-[background-color,border-color,box-shadow] hover:border-white/[0.22] hover:bg-white/[0.17] hover:shadow-[0_14px_42px_rgba(0,0,0,0.30)]"
                >
                  <div className="relative h-11 w-[4.5rem] shrink-0 overflow-hidden rounded-[var(--x-r-xs)] bg-black/40">
                    <Image
                      src={p.image}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="72px"
                    />
                  </div>
                  <div className="min-w-0 flex-1 text-left">
                    <div className="text-sm font-medium leading-snug text-white">{title}</div>
                    <div className="mt-0.5 text-xs text-white/68">{t("fullCaseStudy")}</div>
                  </div>
                  <span
                    className="shrink-0 text-white/58 transition-colors group-hover/link:text-[color:var(--x-accent)]"
                    aria-hidden
                  >
                    →
                  </span>
                </Link>
              ) : (
                <button
                  type="button"
                  className="flex w-full items-center gap-3 rounded-[var(--x-r-md)] border border-white/[0.22] bg-white/[0.10] p-3 text-left text-white/78 shadow-[0_10px_34px_rgba(0,0,0,0.22)] backdrop-blur-md"
                >
                  {title}
                  <span className="text-xs text-white/62">{t("previewOnly")}</span>
                </button>
              )}
            </li>
          );
        })}
      </ul>

      {!reduceMotion ? (
        <p className="mt-3 hidden text-center text-[11px] tracking-wide text-white/58 md:block">{t("previewHint")}</p>
      ) : null}
    </article>
  );
}

export function WorkPortfolio({
  locale,
  folders,
}: {
  locale: string;
  folders: WorkFolder[];
}) {
  const t = useTranslations("workPage");

  const folderTitle = (id: WorkFolder["id"]) => t(`folders.${id}`);

  return (
    <>
      <WorkIntroHero />
      <section
        id="work-index"
        className="scroll-mt-[var(--header-h,4.75rem)] flex min-h-svh items-center bg-black py-10 md:py-14"
      >
        <div className="mx-auto w-full max-w-6xl px-4">
          <h2 className="sr-only">{t("sectionTitle")}</h2>
          <div className="grid gap-6 md:grid-cols-3 md:gap-5">
        {folders.map((folder) => (
          <FolderCard
            key={folder.id}
            folder={folder}
            locale={locale}
            folderTitle={folderTitle(folder.id)}
          />
        ))}
          </div>
        </div>
      </section>
    </>
  );
}
