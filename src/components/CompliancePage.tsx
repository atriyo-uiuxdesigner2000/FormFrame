import React from 'react';
import { Calculator, Mail, ShieldCheck } from 'lucide-react';
import { SeoRouteConfig } from '../data/seoRoutes';
import { FaqSection } from './FaqSection';

interface CompliancePageProps {
  route: SeoRouteConfig;
  onOpenCalculator: () => void;
}

export const CompliancePage: React.FC<CompliancePageProps> = ({
  route,
  onOpenCalculator,
}) => {
  return (
    <div className="space-y-8">
      <article className="bg-white border border-stone-200 rounded-2xl p-6 sm:p-10 max-w-4xl mx-auto">
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#18181B] tracking-tight">
          {route.h1}
        </h1>
        <p className="text-base text-stone-600 mt-2 leading-relaxed">{route.subtitle}</p>

        <div className="mt-7 pt-6 border-t border-stone-200 space-y-5 text-sm sm:text-base text-stone-700 leading-relaxed">
          {route.kind === 'about' && (
            <>
              <p>
                <strong>FormFrame</strong> is a fast, 100% client-side body shape and wardrobe
                proportion calculator designed around positive, practical tailoring advice. Instead
                of asking you to upload photos or create an account, all ratio math runs locally
                inside your web browser.
              </p>
              <p>
                Every body carries unique proportions. Rather than rigid sizing rules, FormFrame uses
                Waist-to-Hip and Upper-to-Lower ratios to suggest balanced necklines, denim cuts,
                dresses, shirts, and layering pieces that help you shop with confidence.
              </p>
              <div className="bg-[#FAF9F6] border border-stone-200 rounded-xl p-5 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#18181B]">Zero Photo Upload Architecture</p>
                  <p className="text-sm text-stone-600 mt-1">
                    Your measurements and quiz selections stay exclusively on your own device via
                    browser localStorage and can be cleared anytime in one click.
                  </p>
                </div>
              </div>
            </>
          )}

          {route.kind === 'privacy' && (
            <>
              <section className="space-y-2">
                <h2 className="font-serif text-xl font-semibold text-[#18181B]">
                  1. Zero Photo Uploads &amp; Local Browser Storage
                </h2>
                <p>
                  FormFrame never collects, transmits, or stores body photographs, personal
                  measurements, or quiz responses on any external server. Any numbers you enter are
                  processed strictly in-memory and saved locally in your browser&apos;s{' '}
                  <code>localStorage</code> for convenience. You may erase saved values anytime
                  using the Reset button.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-serif text-xl font-semibold text-[#18181B]">
                  2. Cookies &amp; Google AdSense Disclosure
                </h2>
                <p>
                  To keep FormFrame free to use, third-party vendors, including Google, may use
                  cookies to serve ads based on your prior visits to this website or other websites.
                  Google&apos;s use of advertising cookies enables it and its partners to serve ads
                  based on your visit to FormFrame and/or other sites on the Internet.
                </p>
                <p>
                  You may opt out of personalized advertising by visiting Google&apos;s Ads Settings
                  or by visiting{' '}
                  <a
                    href="https://www.aboutads.info/choices/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#B45309] underline underline-offset-4 hover:text-[#92400E]"
                  >
                    aboutads.info/choices
                  </a>
                  .
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-serif text-xl font-semibold text-[#18181B]">
                  3. Questions or Data Requests
                </h2>
                <p>
                  If you have questions regarding this Privacy Policy, email us at{' '}
                  <a
                    href="mailto:support@formframe.app"
                    className="text-[#B45309] underline underline-offset-4 hover:text-[#92400E]"
                  >
                    support@formframe.app
                  </a>
                  .
                </p>
              </section>
            </>
          )}

          {route.kind === 'terms' && (
            <>
              <section className="space-y-2">
                <h2 className="font-serif text-xl font-semibold text-[#18181B]">
                  1. General Fashion &amp; Styling Guidance
                </h2>
                <p>
                  All body shape classifications, proportion ratios, and wardrobe recommendations on
                  FormFrame are provided strictly for general fashion and styling inspiration. They
                  do not constitute medical, health, or anatomical assessments.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-serif text-xl font-semibold text-[#18181B]">
                  2. Acceptable Use &amp; Intellectual Property
                </h2>
                <p>
                  You may download and save your generated PNG Outfit Cheat Sheets for personal
                  shopping and wardrobe planning. Automated scraping, mirroring, or commercial
                  redistribution of FormFrame content is not permitted.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-serif text-xl font-semibold text-[#18181B]">
                  3. Disclaimer of Warranties
                </h2>
                <p>
                  FormFrame is provided &ldquo;as is&rdquo; without warranties of any kind. Garment
                  sizing and fabric drape vary across clothing brands, so we recommend trying
                  multiple cuts that feel comfortable and authentic to your personal taste.
                </p>
              </section>
            </>
          )}

          {route.kind === 'contact' && (
            <div className="space-y-5">
              <p>
                We welcome feedback on outfit guides, fit notes, accessibility improvements, or
                editorial corrections. Reach our team directly by email:
              </p>

              <div className="bg-[#FAF9F6] border border-stone-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white border border-stone-200 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-[#B45309]" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-stone-500">Email Support</p>
                    <a
                      href="mailto:support@formframe.app"
                      className="text-base sm:text-lg font-semibold text-[#18181B] hover:text-[#B45309] underline underline-offset-4"
                    >
                      support@formframe.app
                    </a>
                  </div>
                </div>
                <a
                  href="mailto:support@formframe.app"
                  className="inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-[#FAF9F6] bg-[#18181B] hover:bg-stone-800 rounded-xl transition-colors whitespace-nowrap shrink-0"
                >
                  Send Email
                </a>
              </div>

              <p className="text-xs text-stone-500">
                Typical response window: 1–2 business days. Please do not include sensitive
                personal information in your message.
              </p>
            </div>
          )}
        </div>

        <div className="mt-8 pt-6 border-t border-stone-200">
          <button
            type="button"
            onClick={onOpenCalculator}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#FAF9F6] bg-[#B45309] hover:bg-[#92400E] rounded-xl transition-colors cursor-pointer"
          >
            <Calculator className="w-4 h-4" />
            <span>Return to Calculator</span>
          </button>
        </div>
      </article>

      {route.faqs.length > 0 && (
        <div className="max-w-4xl mx-auto">
          <FaqSection faqs={route.faqs} />
        </div>
      )}
    </div>
  );
};
