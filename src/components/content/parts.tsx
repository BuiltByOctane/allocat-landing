import { PLAY_STORE_URL } from "@/lib/links";
import { trackClick } from "@/lib/track";
import type { ReactNode } from "react";

/** A table that scrolls sideways on phones. The first cell of each row is its header. */
export const Table = ({ caption, head, rows }: { caption: string; head: string[]; rows: ReactNode[][] }) => (
  <div className="table-scroll" tabIndex={0} role="region" aria-label={caption}>
    <table>
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr>
          {head.map((h) => (
            <th key={h} scope="col">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((cells, r) => (
          <tr key={r}>
            {cells.map((c, i) => (i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i}>{c}</td>))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

/** Questions with their answers in plain view. */
export const Faqs = ({ items }: { items: { q: string; a: ReactNode }[] }) => (
  <>
    <h2>Common questions</h2>
    {items.map(({ q, a }) => (
      <div key={q}>
        <h3>{q}</h3>
        <p>{a}</p>
      </div>
    ))}
  </>
);

export const Ext = ({ href, children }: { href: string; children: ReactNode }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    onClick={href === PLAY_STORE_URL ? trackClick("cta_play_click") : undefined}
  >
    {children}
  </a>
);

export const Sources = ({ items }: { items: { label: string; href: string }[] }) => (
  <>
    <h2>Sources</h2>
    <ul>
      {items.map((s) => (
        <li key={s.href}><Ext href={s.href}>{s.label}</Ext></li>
      ))}
    </ul>
  </>
);
