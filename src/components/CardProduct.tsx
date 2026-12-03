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
    purchaseBtnDescription = "Get Started",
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
      className={`flex h-full flex-col rounded-2xl border bg-white p-6 transition-shadow ${
        featured
          ? "border-indigo-500 shadow-xl shadow-indigo-500/10 ring-1 ring-indigo-500"
          : "border-slate-200 shadow-sm hover:shadow-md"
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-xl font-bold text-slate-900">{title}</h3>
        {badgeText && (
          <span
            className={`whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide ${
              featured
                ? "bg-indigo-600 text-white"
                : "bg-emerald-100 text-emerald-800"
            }`}
          >
            {badgeText}
          </span>
        )}
      </div>

      <p className="mt-2 text-sm text-slate-600">{description}</p>

      {priceTag !== undefined && (
        <div className="mt-5 rounded-xl bg-slate-50 p-4">
          <div className="flex items-baseline gap-1">
            <span className="text-lg font-semibold text-slate-700">£</span>
            <span className="text-4xl font-extrabold tracking-tight text-slate-900">
              {priceTag}
            </span>
            <span className="text-sm text-slate-500">/month</span>
          </div>
          <p className="mt-1 text-xs text-slate-500">{priceDescription}</p>
        </div>
      )}

      <ul className="mt-6 flex flex-1 flex-col gap-3">
        {bulletPoints.map((point, index) => (
          <li key={index} className="flex items-start gap-2.5 text-sm text-slate-600">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-xs font-bold text-indigo-600">
              ✓
            </span>
            <span>{point}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6 pt-4">
        {active && (
          <button
            type="button"
            className={`w-full rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
              featured
                ? "bg-indigo-600 text-white hover:bg-indigo-500"
                : "bg-slate-900 text-white hover:bg-slate-800"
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
