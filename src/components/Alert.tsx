interface AlertProps {
  text: string;
  dark?: boolean;
}

export const Alert: React.FC<AlertProps> = ({ text, dark }) => {
  return (
    <div
      className={`w-full rounded-md border px-4 py-3.5 text-sm ${
        dark
          ? "border-hairline bg-surface text-ink"
          : "border-ink bg-ink text-paper"
      }`}
    >
      {text}
    </div>
  );
};
