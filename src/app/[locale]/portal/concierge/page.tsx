import { getTranslations } from "next-intl/server";
import { Compass, Heart, Car, Scale, Star, ChevronRight } from "lucide-react";
import { ServiceCard } from "@/components/cards/service-card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/cn";

const services = [
  {
    key: "golf",
    title: "Golf Concierge",
    description:
      "Priority tee times, professional coaching, equipment care, and access to partner courses across Southeast Asia.",
    icon: Compass,
  },
  {
    key: "dining",
    title: "Private Dining",
    description:
      "In-residence chefs, curated wine cellars, exclusive restaurant reservations, and bespoke catering for your events.",
    icon: Star,
  },
  {
    key: "travel",
    title: "Travel & Transport",
    description:
      "Airport transfers, private vehicle fleet, helicopter charters, and bespoke travel itineraries throughout Myanmar.",
    icon: Car,
  },
  {
    key: "wellness",
    title: "Wellness & Spa",
    description:
      "In-residence spa treatments, personal trainers, yoga instructors, and holistic wellness programs tailored to you.",
    icon: Heart,
  },
  {
    key: "legal",
    title: "Legal & Advisory",
    description:
      "Trusted legal counsel, property management, financial advisory, and estate planning through our partner network.",
    icon: Scale,
  },
  {
    key: "lifestyle",
    title: "Lifestyle Management",
    description:
      "Personal shopping, event planning, household staffing, and everyday arrangements handled with discretion.",
    icon: Star,
  },
];

export default async function ConciergePage() {
  let t: (key: string) => string;
  try {
    const translations = await getTranslations("portal.concierge");
    t = (key: string) => {
      try {
        return translations(key);
      } catch {
        return key;
      }
    };
  } catch {
    t = (key: string) => key;
  }

  return (
    <div className="mx-auto max-w-5xl px-8 lg:px-16 py-16 space-y-10">
      {/* Header */}
      <div>
        <h1 className="font-heading text-3xl font-bold text-noir md:text-4xl">
          {t("title") !== "title" ? t("title") : "Concierge Services"}
        </h1>
        <p className="mt-2 font-body text-base text-charcoal-500">
          {t("subtitle") !== "subtitle"
            ? t("subtitle")
            : "Bespoke services tailored to your lifestyle"}
        </p>
      </div>

      <Separator gold />

      {/* Services Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => {
          const translatedTitle =
            t(`services.${service.key}.title`) !==
            `services.${service.key}.title`
              ? t(`services.${service.key}.title`)
              : service.title;
          const translatedDescription =
            t(`services.${service.key}.description`) !==
            `services.${service.key}.description`
              ? t(`services.${service.key}.description`)
              : service.description;

          return (
            <div key={service.key} className="flex flex-col">
              <ServiceCard
                title={translatedTitle}
                description={translatedDescription}
                icon={service.icon}
              />
              <div className="mt-3 px-1">
                <button
                  type="button"
                  className={cn(
                    "inline-flex items-center gap-1",
                    "font-body text-xs font-medium uppercase tracking-wider",
                    "text-gold-600 transition-colors hover:text-gold-700",
                    "cursor-pointer"
                  )}
                >
                  Enquire
                  <ChevronRight className="size-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Contact section */}
      <Separator />
      <div className="rounded-sm border border-charcoal-200 bg-white p-8 shadow-card text-center">
        <h2 className="font-heading text-xl font-semibold text-noir">
          Need Something Special?
        </h2>
        <p className="mt-2 max-w-lg mx-auto font-body text-sm text-charcoal-500 leading-relaxed">
          Our concierge team is available 24/7 to assist with any request,
          however unique. Nothing is too grand, and no detail is too small.
        </p>
        <p className="mt-4 font-body text-sm font-medium text-gold-600">
          concierge@cinqroyal.com
        </p>
      </div>
    </div>
  );
}
