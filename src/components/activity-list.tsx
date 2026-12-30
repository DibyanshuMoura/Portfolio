"use client";

import { useState } from "react";
import { BookIcon, FilmIcon, TvIcon } from "@/components/icons";
import type { Book } from "@/lib/reads";
import type { Watch } from "@/lib/watches";

const FILTERS = [
  { value: "all", label: "All" },
  { value: "books", label: "Books" },
  { value: "movies", label: "Movies" },
  { value: "series", label: "Series" },
] as const;

type Filter = (typeof FILTERS)[number]["value"];

type Row = {
  key: string;
  name: string;
  meta: string;
};

function Group({
  title,
  icon,
  rows,
  delay,
}: {
  title: string;
  icon: React.ReactNode;
  rows: readonly Row[];
  delay: number;
}) {
  return (
    <section
      className="animate-in-up space-y-4"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-center gap-2 border-b border-border/40 pb-2">
        {icon}
        <h2 className="text-2xl font-semibold">{title}</h2>
      </div>
      <ul className="flex flex-col">
        {rows.map((row) => (
          <li
            key={row.key}
            className="flex flex-col gap-0.5 border-b border-border/40 py-3 last:border-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
          >
            <span className="min-w-0 text-sm text-foreground wrap-anywhere">
              {row.name}
            </span>
            <span className="shrink-0 text-xs tabular-nums text-secondary">
              {row.meta}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function watchRows(watches: readonly Watch[]): Row[] {
  return watches.map((watch) => ({
    key: watch.title,
    name: watch.title,
    meta: `IMDb ${watch.rating.toFixed(1)}`,
  }));
}

export function ActivityList({
  books,
  films,
  series,
}: {
  books: readonly Book[];
  films: readonly Watch[];
  series: readonly Watch[];
}) {
  const [filter, setFilter] = useState<Filter>("all");

  const showBooks = filter === "all" || filter === "books";
  const showMovies = filter === "all" || filter === "movies";
  const showSeries = filter === "all" || filter === "series";

  return (
    <>
      <div
        role="group"
        aria-label="Filter activity"
        className="mb-6 flex flex-wrap items-center gap-3 text-xs"
      >
        {FILTERS.map((option, index) => (
          <span key={option.value} className="flex items-center gap-3">
            {index > 0 ? (
              <span aria-hidden className="text-border">
                /
              </span>
            ) : null}
            <button
              type="button"
              aria-pressed={filter === option.value}
              onClick={() => setFilter(option.value)}
              className="cursor-pointer py-2 text-muted-foreground transition-colors duration-150 hover:text-foreground aria-pressed:font-bold aria-pressed:text-foreground"
            >
              {option.label}
            </button>
          </span>
        ))}
      </div>

      <div key={filter} className="flex flex-col gap-10">
        {showBooks ? (
          <Group
            title="Books"
            icon={<BookIcon className="size-4 text-muted-foreground" />}
            rows={books.map((book) => ({
              key: book.title,
              name: book.title,
              meta: book.author,
            }))}
            delay={0}
          />
        ) : null}
        {showMovies ? (
          <Group
            title="Movies"
            icon={<FilmIcon className="size-4 text-muted-foreground" />}
            rows={watchRows(films)}
            delay={80}
          />
        ) : null}
        {showSeries ? (
          <Group
            title="Series"
            icon={<TvIcon className="size-4 text-muted-foreground" />}
            rows={watchRows(series)}
            delay={160}
          />
        ) : null}
      </div>
    </>
  );
}
