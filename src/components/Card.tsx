import type { PropsWithChildren } from "react";

export function Card(props: PropsWithChildren<{ title: string; right?: React.ReactNode }>) {
  return (
    <section className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-[0_12px_30px_rgba(0,0,0,.35)]">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="text-base font-semibold">{props.title}</h2>
        {props.right}
      </div>
      {props.children}
    </section>
  );
}