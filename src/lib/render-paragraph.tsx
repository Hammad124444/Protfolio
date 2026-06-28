export function renderParagraph(text: string, boldParts?: string[]) {
  if (!boldParts?.length) return text;

  const parts: React.ReactNode[] = [];
  let remaining = text;

  boldParts.forEach((bold, i) => {
    const idx = remaining.indexOf(bold);
    if (idx === -1) return;
    if (idx > 0) parts.push(remaining.slice(0, idx));
    parts.push(<strong key={i} className="font-semibold text-foreground">{bold}</strong>);
    remaining = remaining.slice(idx + bold.length);
  });

  if (remaining) parts.push(remaining);
  return parts.length ? parts : text;
}
