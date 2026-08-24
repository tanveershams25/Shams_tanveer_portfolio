"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Star, GitFork, ExternalLink } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { site } from "@/data/site";

type Repo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
};

export default function GithubActivity() {
  const [repos, setRepos] = useState<Repo[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(
      `https://api.github.com/users/${site.githubUsername}/repos?sort=updated&per_page=6`
    )
      .then((res) => {
        if (!res.ok) throw new Error("GitHub API error");
        return res.json();
      })
      .then((data: Repo[]) => {
        if (!cancelled) setRepos(data);
      })
      .catch(() => {
        if (!cancelled) setError(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const topLanguages = repos
    ? Array.from(
        repos.reduce((acc, r) => {
          if (r.language) acc.set(r.language, (acc.get(r.language) ?? 0) + 1);
          return acc;
        }, new Map<string, number>())
      )
        .sort((a, b) => b[1] - a[1])
        .slice(0, 6)
        .map(([lang]) => lang)
    : [];

  return (
    <section id="github" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="// GITHUB.ACTIVITY"
          title="GitHub Activity"
          description="Pulled live from the GitHub API — always current."
        />

        {/* Contribution graph — TODO: this uses the public ghchart.rshah.org
            service, which renders GitHub's contribution graph as an SVG.
            No setup needed; it updates automatically once githubUsername
            in data/site.ts is correct. */}
        <div className="panel mb-6 overflow-x-auto p-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://ghchart.rshah.org/22D3EE/${site.githubUsername}`}
            alt={`${site.name}'s GitHub contribution graph`}
            className="min-w-[640px]"
          />
        </div>

        {error && (
          <p className="mb-6 font-mono text-xs text-ink-faint">
            ▸ Couldn&apos;t load repos — check that githubUsername in data/site.ts is correct.
          </p>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {(repos ?? Array.from({ length: 3 })).map((repo, i) => (
            <motion.div
              key={repo && "id" in repo ? repo.id : i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: i * 0.05 }}
              className="panel panel-hover flex flex-col p-5"
            >
              {repo ? (
                <>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="truncate text-sm font-medium text-ink">{repo.name}</h3>
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noreferrer"
                      className="shrink-0 text-ink-muted hover:text-signal-cyan"
                    >
                      <ExternalLink size={14} />
                    </a>
                  </div>
                  <p className="mt-2 line-clamp-2 text-xs text-ink-muted">
                    {repo.description ?? "No description provided."}
                  </p>
                  <div className="mt-4 flex items-center gap-4 font-mono text-[11px] text-ink-faint">
                    {repo.language && <span>{repo.language}</span>}
                    <span className="flex items-center gap-1">
                      <Star size={12} /> {repo.stargazers_count}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork size={12} /> {repo.forks_count}
                    </span>
                  </div>
                </>
              ) : (
                <div className="h-24 animate-pulse rounded-md bg-board-raised/40" />
              )}
            </motion.div>
          ))}
        </div>

        {topLanguages.length > 0 && (
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="mr-2 font-mono text-[11px] uppercase tracking-wide text-ink-faint">
              Most used
            </span>
            {topLanguages.map((lang) => (
              <span
                key={lang}
                className="rounded-md border border-board-line bg-board-raised/50 px-2.5 py-1 font-mono text-[11px] text-signal-cyan"
              >
                {lang}
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
