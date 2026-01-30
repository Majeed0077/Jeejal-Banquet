type Props = {
  title: string;
  subtitle?: string;
};

export default function SectionTitle({ title, subtitle }: Props) {
  return (
    <div className="text-center">
      <div className="section-divider">
        <span className="diamond" />
      </div>
      <h2 className="section-title mt-3">{title}</h2>
      {subtitle && <p className="mt-2 text-sm text-ink/70">{subtitle}</p>}
      <div className="mt-3 flex justify-center">
        <div className="section-divider">
          <span className="diamond" />
        </div>
      </div>
    </div>
  );
}
