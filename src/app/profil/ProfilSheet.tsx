/* ─────────────────────────────────────────────────────
   ProfilSheet — the paper CV sheet itself, shared by
   /profil (FR) and /profil/en (EN). Copy lives in copy.ts.
   ───────────────────────────────────────────────────── */

import Link from "next/link";
import s from "./profil.module.css";
import { byRepoLine, getOssStats, measuredOn, topRepoNames } from "@/lib/ossStats";
import Reveal from "@/components/Reveal";
import WordsRise from "@/components/WordsRise";
import { AccentBar, Figure, IndexRail, RuleDraw, SheetProgress, SkillRow } from "./ProfilMotion";
import { COPY, figureRows, type ProfilLang } from "./copy";

const EMAIL = "juleszhou01@gmail.com";
const PHONE = "+228 70 41 88 80";
const GITHUB = "https://github.com/iruzen-dono";

export default async function ProfilSheet({ lang }: { lang: ProfilLang }) {
  const c = COPY[lang];
  const { stats } = await getOssStats();
  const figures = figureRows(stats, c);
  const mergedLine = byRepoLine(stats.merged_by_repo);
  const queueLine = byRepoLine(stats.queue_by_repo);
  const topMerged = topRepoNames(stats.merged_by_repo, 3).join(", ");
  const dateLocale = lang === "fr" ? "fr-FR" : "en-GB";

  const primaryCv = lang === "fr" ? "/resume.pdf" : "/resume-en.pdf";
  const secondaryCv = lang === "fr" ? "/resume-en.pdf" : "/resume.pdf";

  return (
    <main id="contenu" tabIndex={-1} className={`${s.page} print-reset outline-none`}>
      <SheetProgress />
      <IndexRail items={c.index} />
      <div className={s.sheet}>
        <nav className={s.topbar}>
          <span>{c.topbar.label}</span>
          <span style={{ display: "flex", gap: 16 }}>
            <Link href="/">{c.topbar.overview}</Link>
            <Link href="/terminal">{c.topbar.terminal}</Link>
            <Link
              href={lang === "fr" ? "/profil/en" : "/profil"}
              aria-label={lang === "fr" ? "English version" : "Version française"}
            >
              {lang === "fr" ? "EN" : "FR"}
            </Link>
          </span>
        </nav>

        <header>
          <h1 className={s.name}>
            <WordsRise text="Jules Zhou" delay={0.05} stagger={0.1} />
          </h1>
          <Reveal mount delay={0.22} y={10}>
            <p className={s.role}>{c.role}</p>
          </Reveal>
          <Reveal mount delay={0.3} y={10}>
            <div className={s.contact}>
              <span>Lomé, Togo</span>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <a href={`tel:${PHONE.replace(/\s/g, "")}`}>{PHONE}</a>
              <a href={GITHUB} target="_blank" rel="noopener noreferrer">
                github.com/iruzen-dono
              </a>
            </div>
          </Reveal>

          <Reveal mount delay={0.38} y={10}>
            <p className={s.seeking}>
              <AccentBar />
              <strong>{c.seeking.strong}</strong>
              {c.seeking.rest}
            </p>
          </Reveal>

          <Reveal mount delay={0.46} y={10}>
            <div className={s.actions}>
              <a className={`${s.btn} ${s.btnSolid}`} href={primaryCv} download>
                {c.actions.primary}
              </a>
              <a className={s.btn} href={secondaryCv} download>
                {c.actions.secondary}
              </a>
              <a className={s.btn} href={GITHUB} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </div>
          </Reveal>

          <Reveal mount delay={0.54} y={10}>
            <p className={s.summary}>
              {c.summary({
                merged: stats.prs.external_merged,
                mergedRepos: stats.prs.merged_external_repos,
                repos: stats.prs.external_repos,
                sent: stats.prs.external,
                topMerged,
              })}
            </p>
          </Reveal>

          <div className={s.figures}>
            {figures.map((f, i) => (
              <Figure
                key={f.label}
                value={f.value}
                label={f.label}
                className={s.figure}
                valueClassName={s.figureValue}
                labelClassName={s.figureLabel}
                delay={i * 0.07}
              />
            ))}
          </div>
        </header>

        <section id="projets" className={s.section}>
          <div className={s.sectionHead}>
            <h2 className={s.sectionTitle}>{c.sections.projects}</h2>
            <RuleDraw className={s.rule} />
          </div>
          {c.projects.map((p, i) => (
            <Reveal key={p.title} className={s.row} delay={Math.min(i, 5) * 0.05} y={14}>
              <article className={s.item}>
                <div className={s.itemMeta}>{p.period}</div>
                <div>
                  <h3 className={s.itemTitle}>
                    <a href={p.href} target="_blank" rel="noopener noreferrer">
                      {p.title}
                    </a>
                  </h3>
                  <p className={s.itemBody}>{p.body}</p>
                  <p className={s.tags}>{p.tags}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </section>

        <section id="open-source" className={s.section}>
          <div className={s.sectionHead}>
            <h2 className={s.sectionTitle}>{c.sections.oss}</h2>
            <RuleDraw className={s.rule} />
          </div>
          <Reveal className={s.row} y={14}>
            <article className={s.item}>
              <div className={s.itemMeta}>
                {c.oss.meta(stats.prs.external, stats.prs.external_merged)}
              </div>
              <div>
                <p className={s.itemBody}>
                  {c.oss.body(stats.prs.external_repos, stats.prs.merged_external_repos)}
                </p>
                <p className={s.tags}>{mergedLine}</p>
                <p className={s.tags}>
                  {stats.prs.external_open > 0 ? c.oss.queue(queueLine) : c.oss.none}
                </p>
                <p className={s.tags}>
                  {c.oss.measured(measuredOn(stats.generated_at, dateLocale))}
                </p>
              </div>
            </article>
          </Reveal>
        </section>

        <section id="competences" className={s.section}>
          <div className={s.sectionHead}>
            <h2 className={s.sectionTitle}>{c.sections.skills}</h2>
            <RuleDraw className={s.rule} />
          </div>
          <dl className={s.skills}>
            {c.skills.map(([label, detail], i) => (
              <SkillRow key={label} term={label} desc={detail} className={s.skillRow} delay={i * 0.06} />
            ))}
          </dl>
        </section>

        <section id="formation" className={s.section}>
          <div className={s.sectionHead}>
            <h2 className={s.sectionTitle}>{c.sections.education}</h2>
            <RuleDraw className={s.rule} />
          </div>
          {c.education.map((e, i) => (
            <Reveal key={e.title} className={s.row} delay={i * 0.06} y={14}>
              <article className={s.item}>
                <div className={s.itemMeta}>{e.period}</div>
                <div>
                  <h3 className={s.itemTitle}>{e.title}</h3>
                  <p className={s.itemBody}>
                    {e.org}
                    {e.body ? " — " + e.body : ""}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </section>

        <Reveal y={10}>
          <footer className={s.foot}>
            <span>
              {c.footer.contact} <a href={`mailto:${EMAIL}`}>{EMAIL}</a> · {PHONE}
            </span>
            <span>
              <a href="/resume.pdf" download>
                {c.footer.cvFr}
              </a>{" "}
              ·{" "}
              <a href="/resume-en.pdf" download>
                {c.footer.cvEn}
              </a>{" "}
              ·{" "}
              <a href={GITHUB} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </span>
          </footer>
        </Reveal>
      </div>
    </main>
  );
}
