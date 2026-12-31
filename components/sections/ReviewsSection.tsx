'use client'

import { Star } from '@/components/ui/Icons'

export interface Review {
  id: number
  name: string
  location: string
  rating: number
  text: string
}

// Emptied Dec 31, 2026: these quotes could not be confirmed as real clients.
export const loneMountainReviews: Review[] = []

interface ReviewsSectionProps {
  reviews?: Review[]
  title?: string
  subtitle?: string
  googleReviewsUrl?: string
}

export function ReviewsSection({
  reviews = loneMountainReviews,
  title = 'Lone Mountain Client Reviews',
  subtitle = 'Read client reviews of Dr. Jan Duffy on Realtor.com',
  googleReviewsUrl = 'https://search.google.com/local/writereview?placeid=ChIJ7XLw8ta5yIARjTZPjgHJWVQ',
}: ReviewsSectionProps) {
  return (
    <section className="py-16 md:py-24 bg-luxury-cream">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-luxury-navy mb-4">
            {title}
          </h2>
          <p className="text-xl text-luxury-charcoal max-w-3xl mx-auto">{subtitle}</p>
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-6 w-6 ${
                    i < 5 ? 'text-luxury-gold fill-luxury-gold' : 'text-luxury-stone'
                  }`}
                />
              ))}
            </div>
            <span className="text-lg font-semibold text-luxury-navy">4.9</span>
            <span className="text-luxury-charcoal">(51 Realtor.com reviews, December 2026)</span>
          </div>
        </div>

        {reviews.length === 0 ? (
          <p className="text-center text-lg text-luxury-charcoal">
            <a href="https://www.realtor.com/realestateagents/63340593275bf055fedf5ff1" target="_blank" rel="noopener noreferrer" className="font-semibold text-luxury-navy underline">
              Read Dr. Jan&apos;s client reviews on Realtor.com (4.9 from 51 reviews, December 2026)
            </a>
          </p>
        ) : null}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full bg-luxury-gold/20 flex items-center justify-center mr-4">
                  <span className="text-luxury-navy font-bold">{review.name[0]}</span>
                </div>
                <div>
                  <h3 className="font-bold text-luxury-navy">{review.name}</h3>
                  <p className="text-sm text-luxury-charcoal">{review.location}</p>
                </div>
              </div>
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < review.rating ? 'text-luxury-gold fill-luxury-gold' : 'text-luxury-stone'
                    }`}
                  />
                ))}
              </div>
              <p className="text-luxury-charcoal italic">&ldquo;{review.text}&rdquo;</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href={googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-luxury-gold hover:text-luxury-gold-light font-semibold"
          >
            Read More Lone Mountain Reviews on Google
            <Star className="h-5 w-5 fill-luxury-gold text-luxury-gold" />
          </a>
        </div>
      </div>
    </section>
  )
}
