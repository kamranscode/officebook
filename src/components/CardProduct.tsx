import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { type ReactNode } from "react";
import { type SubTier } from "~/constants/client/subscriptionTiers";

interface CardProps {
  data: {
    title: string;
    badgeText?: string;
    description: string;
    bulletPoints?: string[];
    priceTag?: string;
    imgUrl?: string;
    priceDescription?: string;
    purchaseTier?: SubTier;
    purchaseBtnDescription?: string;
  };
  wider?: boolean;
  featured?: boolean;
  active?: boolean;
  children?: ReactNode;
}

export const CardProduct: React.FC<CardProps> = ({
  data: {
    title,
    badgeText,
    description,
    bulletPoints = [],
    priceTag,
    priceDescription = "Billed monthly. Cancel anytime.",
    purchaseBtnDescription = "Select Plan",
  },
  featured = false,
  active = true,
  children,
}) => {
  const { data: session } = useSession();
  const router = useRouter();

  const purchaseHandler = () => {
    if (session) {
      void router.push("/account/billing");
    } else {
      void router.push("/login");
    }
  };

  return (
    <div
      className={`flex h-full flex-col rounded-lg border p-7 ${
        featured
          ? "border-ink bg-ink text-paper"
          : "border-hairline bg-surface text-ink"
      }`}
    >
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="font-serif text-2xl tracking-tight">{title}</h3>
        {badgeText && (
          <span
            className={`font-mono text-[10px] uppercase tracking-[0.14em] ${
              featured ? "text-emerald-300" : "text-forest"
            }`}
          >
            {badgeText}
          </span>
        )}
      </div>

      <p
        className={`mt-2 text-sm leading-relaxed ${
          featured ? "text-paper/70" : "text-muted"
        }`}
      >
        {description}
      </p>

      {priceTag !== undefined && (
        <div
          className={`mt-6 border-y py-5 ${
            featured ? "border-paper/15" : "border-hairline"
          }`}
        >
          <div className="flex items-baseline gap-1 font-mono">
            <span className="text-base">£</span>
            <span className="text-4xl font-medium tracking-tight">
              {priceTag}
            </span>
            <span
              className={`text-xs ${featured ? "text-paper/60" : "text-muted"}`}
            >
              / month
            </span>
          </div>
          <p
            className={`mt-1.5 text-xs ${
              featured ? "text-paper/60" : "text-muted"
            }`}
          >
            {priceDescription}
          </p>
        </div>
      )}

      <ul className="mt-6 flex flex-1 flex-col gap-3">
        {bulletPoints.map((point, index) => (
          <li
            key={index}
            className={`flex items-start gap-2.5 text-sm ${
              featured ? "text-paper/85" : "text-muted"
            }`}
          >
            <span
              className={`font-mono text-xs ${
                featured ? "text-emerald-300" : "text-forest"
              }`}
            >
              —
            </span>
            <span>{point}</span>
          </li>
        ))}
      </ul>

      <div className="mt-8">
        {active && (
          <button
            type="button"
            className={`w-full rounded-md px-4 py-3 text-sm font-medium transition-colors ${
              featured
                ? "bg-paper text-ink hover:bg-paper/90"
                : "bg-ink text-paper hover:bg-forest"
            }`}
            onClick={purchaseHandler}
          >
            {purchaseBtnDescription}
          </button>
        )}
        {children}
      </div>
    </div>
  );
};
