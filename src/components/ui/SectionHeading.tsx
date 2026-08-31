interface SectionHeadingProps {
  eyebrow: string;
  heading: string;
  body?: string;
  center?: boolean;
}

export function SectionHeading({ eyebrow, heading, body, center = false }: SectionHeadingProps) {
  return (
    <div className={`section-heading ${center ? 'center' : ''}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{heading}</h2>
      {body && <p className="section-body">{body}</p>}
    </div>
  );
}
