import { PropsWithChildren } from 'react';

type SectionProps = PropsWithChildren<{ id: string; title: string; subtitle?: string }>

export default function Section({ id, title, subtitle, children }: SectionProps) {
  return (
    <section id={id} className="py-16 scroll-mt-20">
      <div className="container-section">
        <h2 className="heading-underline text-2xl md:text-3xl font-bold">{title}</h2>
        {subtitle && <p className="text-gray-600 dark:text-gray-300 mt-2">{subtitle}</p>}
        <div className="mt-8">
          {children}
        </div>
      </div>
    </section>
  );
}

