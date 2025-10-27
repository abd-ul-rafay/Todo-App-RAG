interface IProfileInfoItemProps {
  label: string;
  value?: string | null;
  small?: boolean;
}

export function ProfileInfoItem({ label, value, small }: IProfileInfoItemProps) {
  if (!value) return null;

  return (
    <div>
      <p className="text-sm text-white/50">{label}</p>
      <p className={small ? "text-xs break-all" : "text-base"}>{value}</p>
    </div>
  );
}
