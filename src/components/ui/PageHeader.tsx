import type { ReactNode } from "react";

type PageHeaderProps = {
  title: string;
  intro: string;
  children?: ReactNode;
};

export function PageHeader({ title, intro, children }: PageHeaderProps) {
  return (
    <section className="bg-ink text-white">
      <div className="wrap py-9 sm:py-20">
        <h1 className="h1 rise max-w-4xl">{title}</h1>
        <p className="rise rise-2 mt-3 max-w-2xl sm:mt-5 sm:text-lg text-on-ink">{intro}</p>
        {children}
      </div>
    </section>
  );
}
