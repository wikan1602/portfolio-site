export default function PageHeader({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <header className="shell pb-[clamp(36px,5vw,72px)] pt-[clamp(48px,7vw,104px)]">
      <h1 className="max-w-[18ch] text-[clamp(38px,6vw,80px)] font-bold leading-none tracking-[-0.04em]">{title}</h1>
      {children && <div className="mt-7 max-w-[60ch] text-[clamp(17px,1.4vw,20px)] leading-relaxed text-muted">{children}</div>}
    </header>
  );
}
