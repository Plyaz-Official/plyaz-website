import { fields } from "@keystatic/core";
import { createReader } from "@keystatic/core/reader";
import Image from "next/image";
import config from "../../../keystatic.config";

export default async function FieldNotes() {
  const collection = config.collections.insights;
  // The archive predates mandatory descriptions. The editor still validates new entries.
  const reader = createReader(process.cwd(), {
    ...config,
    collections: {
      insights: {
        ...collection,
        schema: { ...collection.schema, description: fields.text({ label: "Description" }) },
      },
    },
  });
  const entries = await reader.collections.insights.all();
  const notes = entries
    .filter(
      ({ slug, entry }) =>
        entry.poster &&
        !["news-2", "news-3", "the-opportunity-gap-modern-football"].includes(
          slug,
        ),
    )
    .sort((a, b) =>
      String(b.entry.publishDate).localeCompare(String(a.entry.publishDate)),
    )
    .slice(0, 6);
  const posters = await Promise.all(
    notes.map(async ({ slug, entry }) => {
      const image = await import(
        /* webpackInclude: /\.(png|jpe?g|webp|avif)$/i */ `../../content/insights/${slug}/${entry.poster}`
      );
      return image.default;
    }),
  );
  const total = notes.length;
  const fmt = (date: string | null) =>
    date
      ? new Date(date).toLocaleDateString("en-GB", {
          timeZone: "Europe/London",
        })
      : "";
  return (
    <section
      className="notes on-dark"
      data-theme="dark"
      data-chapter="04 / Field notes"
      aria-labelledby="notes-title"
    >
      <div className="notes-pin">
        <div className="notes-track" data-notes-track>
          <header className="notes-intro">
            <h2 id="notes-title" className="notes-title">
              What happens <em className="accent">after</em> the academy gate.
            </h2>
            <p className="notes-lede">
              Essays on academy release, player funding and what agents see
              between trials.
            </p>
            <a
              href="https://web.plyaz.net/en/blog"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline notes-all"
            >
              All insights
              <span className="arrow diag" aria-hidden="true">
                <span>↗</span>
                <span>↗</span>
              </span>
            </a>
          </header>

          {notes.map((n, index) => (
            <article key={n.slug} className="note" data-note>
              <a
                href={`/insights/${n.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="note-link"
              >
                <div className="frame note-frame">
                  <Image
                    src={posters[index]}
                    sizes="(min-width:1024px) 30vw, 74vw"
                    loading="lazy"
                    alt=""
                    className="note-img"
                    data-note-img
                  />
                </div>
                <div className="note-body">
                  <p className="eyebrow note-meta">
                    <span>{fmt(n.entry.publishDate)}</span>
                    <span>
                      {n.entry.author?.includes("@") ? "PLYAZ" : n.entry.author}
                    </span>
                  </p>
                  <h3 className="note-title">{n.entry.title}</h3>
                  <span className="note-read ulink">Read the essay</span>
                </div>
              </a>
            </article>
          ))}
        </div>

        <div className="wrap notes-progress" aria-hidden="true">
          <span className="eyebrow">Scroll</span>
          <div className="notes-bar">
            <i data-notes-bar></i>
          </div>
          <span className="eyebrow tabular-nums">{total} essays</span>
        </div>
      </div>
    </section>
  );
}
