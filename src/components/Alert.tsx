interface AlertProps {
  text: string;
  dark?: boolean;
}

export const Alert: React.FC<AlertProps> = ({ text, dark }) => {
  return (
    <div
      className={`w-full rounded-xl border px-4 py-3.5 text-sm font-medium ${
        dark
          ? "border-slate-200 bg-white text-slate-700 shadow-sm"
          : "border-slate-700 bg-slate-900 text-slate-100"
      }`}
    >
      {text}
    </div>
  );
};
