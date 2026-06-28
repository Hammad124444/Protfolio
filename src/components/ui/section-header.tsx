interface SectionHeaderProps {
  label: string;
  title: string;
  headline?: string;
  action?: React.ReactNode;
}

export function SectionHeader({ label, title, headline, action }: SectionHeaderProps) {
  return (
    <div className="mb-14 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="section-label">{label}</p>
        <h2 className="section-title">{title}</h2>
        {headline && <p className="section-headline">{headline}</p>}
      </div>
      {action}
    </div>
  );
}
