type SectionHeaderProps = {
  label: string;
  title: string;
  body: string;
};

export function SectionHeader({ label, title, body }: SectionHeaderProps) {
  return (
    <div className="section-header">
      <span className="section-header__label">{label}</span>
      <h2>{title}</h2>
      <p>{body}</p>
    </div>
  );
}
