interface IInfoItemProps {
  label: string;
  value?: string | null;
}

export function InfoItem({ label, value }: IInfoItemProps) {
  if (!value) return null;

  return (
    <div>
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className={"text-sm md:text-base break-all"}>{value}</p>
    </div>
  );
}
