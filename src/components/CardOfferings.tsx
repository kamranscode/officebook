interface CardOfferingsProps {
  title: string;
  text: string;
  meta?: string;
  image?: string;
}

export const CardOfferings: React.FC<CardOfferingsProps> = ({
  title,
  text,
  meta,
  image = "/static/images/conference-room.jpg",
}) => {
  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-hairline bg-surface">
      <div className="h-52 w-full overflow-hidden border-b border-hairline bg-paper">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        {meta && (
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-forest">
            {meta}
          </p>
        )}
        <h3 className="mt-2 font-serif text-2xl text-ink">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
      </div>
    </article>
  );
};
