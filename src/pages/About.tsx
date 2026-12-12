import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  ArrowRight,
  Star,
  CheckCircle2,
  Edit3,
} from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl } from '../data/business';
import { MEDIA } from '../data/assets';
import { SeoHead } from '../components/SeoHead';
import { Hero } from '../components/Hero';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SectionHeader } from '../components/SectionHeader';
import { FinalCta } from '../components/FinalCta';

export function About() {
  return (
    <>
      <SeoHead
        title="About Us | Abbu Rexine Work And Auto Consultant, Jagtial"
        description="Learn about Abbu Rexine Work And Auto Consultant (Abbu Auto Consultant) on Yawar Road, Opp. Balaji Theater, Jagtial — our two-wheeler consulting, sales & purchase support, and rexine work."
        path="/about"
        schemaType="WebPage"
      />

      <Hero
        compact
        eyebrow="About The Business"
        title="Abbu Rexine Work And Auto Consultant"
        subtitle="Also known as Abbu Auto Consultant — serving riders and two-wheeler owners in Jagtial, Telangana with two-wheeler sales & purchase assistance, auto consulting, and rexine work."
        image={MEDIA.twoWheelerShowroom}
        imageAlt="Two-wheeler showroom and workshop bay (illustrative visual)"
        showCallButton
        whatsappMessage="Hello Abbu Rexine Work And Auto Consultant, I would like to know more about your services."
      >
        <Breadcrumbs items={[{ label: 'About Us' }]} />
      </Hero>

      {/* About the Business & Background */}
      <section className="bg-[#0b0c0e] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-8">
              <div>
                <SectionHeader
                  eyebrow="Who We Are"
                  title="About The Business"
                  description="A practical, approachable local shop on Yawar Road, Balaji Nagar / Puranipet, Jagtial."
                />
                <p className="mt-5 text-sm leading-relaxed text-[#b8bec9] sm:text-base">
                  <strong>{BUSINESS.name}</strong> (commonly referred to as{' '}
                  <strong>{BUSINESS.shortName}</strong>) operates from H. No. 1-1-182, opposite
                  Balaji Theater on Yawar Road in Jagtial, Telangana. Our business combines two-wheeler
                  market assistance with hands-on rexine work so local riders have a single,
                  convenient point of contact.
                </p>
              </div>

              {/* Business Background with Honest Editable Placeholder */}
              <div className="border border-white/10 bg-[#121418] p-6 sm:p-8">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#d9822b]">
                    Our Business Background
                  </span>
                  <span className="inline-flex items-center gap-1.5 border border-white/15 bg-[#0b0c0e] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#9ea4b0]">
                    <Edit3 className="h-3 w-3 text-[#d9822b]" />
                    <span>Editable Story Slot</span>
                  </span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold uppercase text-[#f5f3ee]">
                  Grounded In Local Jagtial Service
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#9ea4b0]">
                  Our focus has always been straightforward: helping customers in and around Jagtial
                  navigate two-wheeler buying and selling decisions while delivering tidy, practical
                  rexine work from our Yawar Road address.
                </p>
                <div className="mt-4 border-l-2 border-[#d9822b] bg-[#0b0c0e]/70 p-4 font-mono text-xs leading-relaxed text-[#9ea4b0]">
                  [Editable Owner / History Note]: {BUSINESS.editableProfile.ownerNotePlaceholder}
                </div>
              </div>

              {/* What We Do */}
              <div>
                <h3 className="font-display text-3xl font-bold uppercase text-[#f5f3ee]">
                  What We Do
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#9ea4b0] sm:text-base">
                  Every enquiry we handle falls clearly within three core areas:
                </p>
                <div className="mt-5 space-y-4">
                  {[
                    {
                      title: 'Two-Wheeler Sales & Purchase',
                      detail:
                        'Assisting customers who want to buy or sell motorcycles and scooters, helping them explore available options and discuss pricing openly.',
                    },
                    {
                      title: 'Auto Consulting',
                      detail:
                        'Providing consultation around two-wheeler buying and selling so customers can evaluate suitability and make informed choices.',
                    },
                    {
                      title: 'Rexine Work',
                      detail:
                        'Delivering rexine-related upholstery and seat finishing work with clean stitching, durable surfaces, and tidy everyday presentation.',
                    },
                  ].map((item, i) => (
                    <div
                      key={item.title}
                      className="flex gap-4 border border-white/10 bg-[#121418] p-5"
                    >
                      <span className="font-mono text-sm font-bold text-[#d9822b]">
                        0{i + 1}
                      </span>
                      <div>
                        <h4 className="font-display text-xl font-bold uppercase text-[#f5f3ee]">
                          {item.title}
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#9ea4b0]">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Visual + Trust + Location Card */}
            <div className="lg:col-span-5 space-y-6">
              <div className="overflow-hidden border border-white/10 bg-[#121418] p-2">
                <img
                  src={MEDIA.autoConsulting}
                  alt="Motorcycle handlebar and key on dark workbench (illustrative visual)"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="px-3 py-2.5 font-mono text-[11px] uppercase tracking-wider text-[#9ea4b0]">
                  Illustrative automotive visual — replaceable with shop &amp; owner photography
                </div>
              </div>

              <div className="border border-white/10 bg-[#121418] p-6">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#d9822b]">
                  <Star className="h-4 w-4 fill-[#d9822b]" />
                  <span>Google Business Rating</span>
                </div>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="font-display text-5xl font-bold text-[#f5f3ee]">
                    {BUSINESS.rating.score}
                  </span>
                  <span className="font-mono text-sm text-[#9ea4b0]">
                    / {BUSINESS.rating.outOf} ({BUSINESS.rating.reviewCount} reviews)
                  </span>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#9ea4b0]">
                  We keep all business facts strictly accurate and never invent unverifiable awards,
                  certifications, or fabricated reviews.
                </p>
              </div>

              <div className="border border-white/10 bg-[#121418] p-6 space-y-4">
                <h3 className="font-display text-2xl font-bold uppercase text-[#f5f3ee]">
                  Location &amp; Contact Details
                </h3>
                <div className="space-y-3 text-sm text-[#b8bec9]">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#d9822b]" />
                    <address className="not-italic">{BUSINESS.address.full}</address>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 shrink-0 text-[#d9822b]" />
                    <a href={BUSINESS.phoneHref} className="font-mono text-[#f5f3ee] hover:text-[#d9822b]">
                      {BUSINESS.phoneDisplay}
                    </a>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#d9822b]" />
                    <div>
                      <div>Mon – Sat: 9:00 AM – 8:30 PM</div>
                      <div className="text-[#d9822b]">Sunday: Closed</div>
                    </div>
                  </div>
                </div>
                <div className="pt-2 flex flex-wrap gap-2.5">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 bg-[#d9822b] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0b0c0e] hover:bg-[#e89b48]"
                  >
                    <span>Contact Us</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <a
                    href={buildWhatsAppUrl(
                      'Hello Abbu Rexine Work And Auto Consultant, I would like to visit or make an enquiry.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[#25d366]/45 bg-[#122019] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#f5f3ee]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#25d366]" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach & Expertise + Why Contact Us */}
      <section className="border-t border-white/10 bg-[#0e1014] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="border border-white/10 bg-[#121418] p-7">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#d9822b]">
                01 • Approach
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold uppercase text-[#f5f3ee]">
                Our Approach To Customers
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#9ea4b0]">
                We value clear, respectful conversations. Whether you are a first-time buyer, an
                owner looking to sell, or a rider visiting for rexine work, we listen to your
                requirement first and explain what is practical.
              </p>
            </div>

            <div className="border border-white/10 bg-[#121418] p-7">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#d9822b]">
                02 • Expertise
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold uppercase text-[#f5f3ee]">
                Our Services &amp; Expertise
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#9ea4b0]">
                Our work centers on two-wheeler sales &amp; purchase support, local auto consulting,
                and quality rexine finishing—delivered directly from our Yawar Road premises without
                middleman confusion.
              </p>
            </div>

            <div className="border border-white/10 bg-[#121418] p-7">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#d9822b]">
                03 • Accessibility
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold uppercase text-[#f5f3ee]">
                Why Customers Contact Us
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#9ea4b0]">
                {[
                  'Checking current two-wheeler availability & pricing',
                  'Getting guidance before buying or selling a two-wheeler',
                  'Enquiring about rexine work options & fitment',
                  'Easy phone & WhatsApp reachability Mon – Sat',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d9822b]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
