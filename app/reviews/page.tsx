import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Star, MessageCircle, ArrowRight, Users } from 'lucide-react';
import WhatsAppButton from '@/components/WhatsAppButton';
import { reviews } from '@/data/reviews';
import { DEFAULT_WHATSAPP_MESSAGE, getWhatsAppUrl } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Customer Reviews',
  description:
    'Read real customer reviews and travel experiences with Godus Travel And Tour. See what our clients say about our travel packages, visa services, and tours.',
  openGraph: {
    title: 'Customer Reviews | Godus Travel And Tour',
    description: 'Real customer reviews and testimonials for Godus Travel And Tour, Ghana.',
  },
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          size={14}
          className={s <= rating ? 'text-[#F5D51B] fill-[#F5D51B]' : 'text-gray-200 fill-gray-200'}
        />
      ))}
    </div>
  );
}

export default function ReviewsPage() {
  const hasReviews = reviews.length > 0;

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative py-20 sm:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/gallery/image3_polished_with_watermark.png"
            alt="Customer reviews — Godus Travel And Tour"
            fill className="object-cover object-top" priority sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/85 to-[#13B9D5]/50" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-[#F5D51B] font-semibold text-xs sm:text-sm uppercase tracking-widest mb-3">
            What Our Clients Say
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
            Customer Reviews
          </h1>
          <p className="text-white/85 text-sm sm:text-lg leading-relaxed max-w-2xl mx-auto">
            Real experiences from real travellers who booked their journeys through Godus Travel And Tour.
          </p>
        </div>
      </section>

      {/* ── Stats bar ── */}
      <div className="bg-[#13B9D5] py-5 sm:py-6">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-2xl sm:text-3xl font-black text-white">{hasReviews ? reviews.length : '—'}</p>
              <p className="text-white/80 text-xs sm:text-sm font-medium">Reviews</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-black text-white">
                {hasReviews ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : '—'}
              </p>
              <p className="text-white/80 text-xs sm:text-sm font-medium">Average Rating</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-black text-white">100%</p>
              <p className="text-white/80 text-xs sm:text-sm font-medium">Verified Clients</p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Reviews content ── */}
      <section className="py-14 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {hasReviews ? (
            <>
              <div className="text-center mb-10 sm:mb-14">
                <p className="text-[#13B9D5] font-semibold text-xs sm:text-sm uppercase tracking-widest mb-3">Testimonials</p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 section-heading">
                  What Our Clients Say
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                {reviews.map((review) => (
                  <div key={review.id} className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 card-hover">
                    <div className="flex items-start gap-3 mb-4">
                      {review.image ? (
                        <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                          <Image src={review.image} alt={review.name} fill className="object-cover" />
                        </div>
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-[#13B9D5]/10 flex items-center justify-center flex-shrink-0">
                          <span className="text-[#13B9D5] font-bold text-lg">{review.name[0]}</span>
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="font-bold text-gray-900 text-sm truncate">{review.name}</p>
                        <p className="text-xs text-gray-500 truncate">{review.location}</p>
                        <StarRating rating={review.rating} />
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed mb-3 italic">&ldquo;{review.text}&rdquo;</p>
                    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                      <span className="text-xs text-[#13B9D5] font-medium">{review.destination}</span>
                      <span className="text-xs text-gray-400">{review.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            /* ── Placeholder when no reviews yet ── */
            <div className="max-w-3xl mx-auto">
              <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-8 sm:p-12 text-center">
                <div className="w-20 h-20 bg-[#13B9D5]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users size={36} className="text-[#13B9D5]" />
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 mb-3">
                  Reviews Coming Soon
                </h2>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-6 max-w-md mx-auto">
                  We are collecting genuine reviews from our clients. Real testimonials from real travellers will appear here — no fake reviews, ever.
                </p>

                {/* Star display placeholder */}
                <div className="flex justify-center gap-2 mb-6">
                  {[1,2,3,4,5].map((s) => (
                    <Star key={s} size={28} className="text-[#F5D51B] fill-[#F5D51B]" />
                  ))}
                </div>

                <p className="text-gray-500 text-sm mb-8">
                  Have you travelled with us? We would love to hear about your experience.
                </p>

                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href={getWhatsAppUrl('Hello Godus Travel And Tour, I would like to share my travel experience as a review.')}
                    target="_blank" rel="noopener noreferrer"
                    className="btn-whatsapp inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm shadow-md w-full sm:w-auto"
                  >
                    <MessageCircle size={16} /> Share Your Experience
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 btn-primary px-7 py-3.5 rounded-full font-semibold text-sm w-full sm:w-auto"
                  >
                    Contact Us <ArrowRight size={15} />
                  </Link>
                </div>
              </div>

              {/* How reviews will work */}
              <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { step: '01', title: 'Travel with Us',    desc: 'Book any service or tour package through Godus Travel And Tour.' },
                  { step: '02', title: 'Share Your Story',  desc: 'After your journey, send us a message on WhatsApp with your experience.' },
                  { step: '03', title: 'Your Review Here',  desc: 'Your genuine review will be published on this page for others to read.' },
                ].map((s) => (
                  <div key={s.step} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 text-center">
                    <div className="text-[#13B9D5] font-black text-xs tracking-widest mb-2">STEP {s.step}</div>
                    <h3 className="font-bold text-gray-900 text-sm mb-2">{s.title}</h3>
                    <p className="text-gray-500 text-xs leading-relaxed">{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-14 sm:py-16 bg-gradient-to-r from-[#13B9D5] to-[#64218F]">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
            Ready to Create Your Own Story?
          </h2>
          <p className="text-white/90 mb-7 text-sm sm:text-base">
            Join our growing family of Ghanaian travellers. Book your next journey on WhatsApp.
          </p>
          <WhatsAppButton message={DEFAULT_WHATSAPP_MESSAGE} label="Book Your Journey" size="lg" className="rounded-full shadow-xl mx-auto" />
        </div>
      </section>
    </>
  );
}
