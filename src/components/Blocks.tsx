"use client";

import type { Block } from "@/lib/chat-engine";

/** सामग्री-ब्लॉक रेंडरर — प्रश्नोत्तर, प्रारूप दोनों में प्रयुक्त */
export default function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-3">
      {blocks.map((b, i) => {
        switch (b.t) {
          case "h":
            return (
              <h4 key={i} className="!mt-5 border-l-4 border-brand-icon pl-3 text-[15px] font-bold text-brand">
                {b.x}
              </h4>
            );
          case "p":
            return (
              <p key={i} className="rich-text text-[14.5px] leading-[1.85] text-brand-ink text-justify"
                 dangerouslySetInnerHTML={{ __html: b.x }} />
            );
          case "ul":
            return (
              <ul key={i} className="space-y-1.5">
                {(b.x as string[]).map((it, j) => (
                  <li key={j} className="flex gap-2.5 text-[14px] leading-[1.7] text-brand-ink">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-sm bg-brand-icon" />
                    <span className="rich-text" dangerouslySetInnerHTML={{ __html: it }} />
                  </li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={i} className="list-decimal space-y-1.5 pl-6 text-[14px] leading-[1.7] text-brand-ink marker:font-bold marker:text-brand-accent">
                {(b.x as string[]).map((it, j) => (
                  <li key={j} className="rich-text" dangerouslySetInnerHTML={{ __html: it }} />
                ))}
              </ol>
            );
          case "steps":
            return (
              <div key={i} className="space-y-2.5">
                {(b.x as { no: string; x: string }[]).map((s, j) => (
                  <div key={j} className="flex gap-3 items-start">
                    <span className="shrink-0 rounded-md border border-brand-accent/40 bg-brand-accent/10 px-2 py-1 text-[11px] font-extrabold text-brand-accent min-w-[44px] text-center">
                      {s.no}
                    </span>
                    <span className="rich-text text-[14px] leading-[1.7] text-brand-ink pt-0.5" dangerouslySetInnerHTML={{ __html: s.x }} />
                  </div>
                ))}
              </div>
            );
          case "note":
            return (
              <div key={i} className="rounded-r-lg border-l-4 border-brand-accent bg-brand-card px-4 py-3 text-[13.5px] leading-[1.75] text-brand-ink rich-text"
                   dangerouslySetInnerHTML={{ __html: b.x }} />
            );
          case "result":
            return (
              <div key={i} className="rounded-lg border border-brand-line bg-brand-icon/10 px-4 py-3 text-[14px] leading-[1.75] text-brand-ink rich-text"
                   dangerouslySetInnerHTML={{ __html: b.x }} />
            );
          case "table":
            return <MiniTable key={i} head={b.head || []} rows={b.x as string[][]} />;
          case "format":
            return (
              <div key={i} className="overflow-hidden rounded-xl border-[1.5px] border-brand-mid bg-white">
                <div className="flex items-center justify-between bg-brand-mid px-4 py-2.5 text-white">
                  <span className="text-[12.5px] font-bold tracking-wide">{b.head}</span>
                  {b.tag && (
                    <span className="rounded-full border border-white/40 px-2.5 py-0.5 text-[10.5px] font-semibold text-white/85">
                      {b.tag}
                    </span>
                  )}
                </div>
                <div className="px-5 py-4">
                  <FormatBody html={b.x} />
                </div>
              </div>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}

function MiniTable({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-brand-line">
      <table className="w-full border-collapse text-[13px]">
        {head.length > 0 && (
          <thead>
            <tr>
              {head.map((h, j) => (
                <th key={j} className="bg-brand px-3 py-2 text-left font-bold text-white">{h}</th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {rows.map((r, j) => (
            <tr key={j} className={j % 2 === 0 ? "bg-brand-stripe" : "bg-white"}>
              {r.map((c, k) => (
                <td key={k} className="border-t border-brand-line px-3 py-2 align-top leading-[1.6] rich-text"
                    dangerouslySetInnerHTML={{ __html: c }} />
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** प्रारूप-बॉक्स के अंदर की HTML (f-center, f-blank आदि क्लास) */
export function FormatBody({ html }: { html: string }) {
  const styled = html
    .replace(/class="f-center"/g, 'class="text-center font-extrabold text-brand"')
    .replace(/class="f-right"/g, 'class="text-right"')
    .replace(/class="f-blank"/g, 'class="text-brand-muted"');
  return (
    <div
      className="format-body text-[13.5px] leading-[1.9] text-brand-ink [&>p]:mb-1.5 rich-text"
      dangerouslySetInnerHTML={{ __html: styled }}
    />
  );
}
