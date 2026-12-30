"use client";

import React from "react";

/** हल्का मार्कडाउन — ## शीर्षक, - सूची, **बोल्ड**, --- विभाजक */

function inline(s: string, key: number) {
  const parts = s.split(/(\*\*[^*]+\*\*)/g);
  return (
    <React.Fragment key={key}>
      {parts.map((p, i) =>
        p.startsWith("**") && p.endsWith("**") ? (
          <strong key={i}>{p.slice(2, -2)}</strong>
        ) : (
          <React.Fragment key={i}>{p}</React.Fragment>
        )
      )}
    </React.Fragment>
  );
}

export default function Md({ text, className = "" }: { text: string; className?: string }) {
  const blocks = text.split("\n");
  const out: React.ReactNode[] = [];
  let list: string[] = [];
  let n = 0;

  const flushList = () => {
    if (list.length) {
      out.push(
        <ul key={`ul${n++}`}>
          {list.map((li, i) => (
            <li key={i}>{inline(li, i)}</li>
          ))}
        </ul>
      );
      list = [];
    }
  };

  for (const raw of blocks) {
    const line = raw.trimEnd();
    if (line.startsWith("- ")) {
      list.push(line.slice(2));
      continue;
    }
    flushList();
    if (!line.trim()) continue;
    if (line.startsWith("## ")) out.push(<h3 key={`h${n++}`}>{inline(line.slice(3), n)}</h3>);
    else if (line === "---") out.push(<hr key={`hr${n++}`} className="my-3 border-[var(--line)]" />);
    else out.push(<p key={`p${n++}`}>{inline(line, n)}</p>);
  }
  flushList();

  return <div className={`prose-hi ${className}`}>{out}</div>;
}
