import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import QuoteForm from "@/components/QuoteForm";
import { getDict, type Locale } from "@/lib/i18n";
import { site, whatsappLink } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDict(locale);
  return {
    title: dict.contact.title,
    description: dict.contact.intro,
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const dict = getDict(locale);
  const c = dict.contact;

  const channels = [
    {
      label: c.phoneLabel,
      value: site.phone,
      href: site.phoneHref,
      external: false,
    },
    {
      label: c.whatsappLabel,
      value: site.phone,
      href: whatsappLink(dict.chat.defaultMessage),
      external: true,
    },
    {
      label: c.emailLabel,
      value: site.email,
      href: `mailto:${site.email}`,
      external: false,
    },
  ];

  return (
    <>
      <PageHero kicker={c.kicker} title={c.title} intro={c.intro} />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          {/* ——— Date de contact ——— */}
          <div>
            <Reveal>
              <div className="grid gap-4 sm:grid-cols-3">
                {channels.map((ch) => (
                  <a
                    key={ch.label}
                    href={ch.href}
                    {...(ch.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group rounded-xl border border-petrol-100 p-5 transition-all hover:-translate-y-1 hover:border-gold-400 hover:shadow-lg"
                  >
                    <p className="kicker text-gold-600">{ch.label}</p>
                    <p className="mt-2 break-words text-sm font-semibold text-petrol-950 group-hover:text-petrol-700">
                      {ch.value}
                    </p>
                  </a>
                ))}
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="mt-8 rounded-xl bg-petrol-950 bg-flow p-7 text-white">
                <p className="kicker text-gold-400">{c.addressesLabel}</p>
                <dl className="mt-4 space-y-4 text-sm">
                  <div>
                    <dt className="text-petrol-300/80">{c.hqLabel}</dt>
                    <dd className="font-display mt-1 text-base font-bold">{site.headquarters}</dd>
                  </div>
                  <div>
                    <dt className="text-petrol-300/80">{c.wpLabel}</dt>
                    <dd className="font-display mt-1 text-base font-bold">{site.workpoint}</dd>
                  </div>
                  <div>
                    <dt className="text-petrol-300/80">{c.scheduleLabel}</dt>
                    <dd className="font-display mt-1 text-base font-bold">
                      {site.scheduleDays[locale]}, {site.schedule}
                    </dd>
                  </div>
                </dl>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-petrol-100 p-6">
                  <p className="kicker text-gold-600">{c.deliveryTitle}</p>
                  <p className="mt-2 text-sm leading-relaxed text-petrol-700/85">{c.deliveryText}</p>
                </div>
                <div className="rounded-xl border border-petrol-100 p-6">
                  <p className="kicker text-gold-600">{c.paymentTitle}</p>
                  <p className="mt-2 text-sm leading-relaxed text-petrol-700/85">{c.paymentText}</p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* ——— Formular cerere de ofertă ——— */}
          <Reveal delay={150}>
            <div className="rounded-2xl border border-petrol-100 bg-petrol-50/60 p-7 lg:p-9">
              <h2 className="font-display text-2xl font-bold text-petrol-950">{c.formTitle}</h2>
              <p className="mt-2 text-sm leading-relaxed text-petrol-700/85">{c.formIntro}</p>
              <div className="mt-7">
                <QuoteForm dict={c} />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
