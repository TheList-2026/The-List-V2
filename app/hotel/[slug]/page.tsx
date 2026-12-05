
import { notFound } from 'next/navigation'
import { SwipeFeed } from '@/components/feed/swipe-feed'
import { getHotels } from '@/lib/get-hotels'
import { toPlaces } from '@/lib/to-places'

export const dynamic = 'force-dynamic'

export default async function HotelPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const hotels = await getHotels()

  const hotel = hotels.find(
    (h) =>
      h.id === slug ||
      (slug === 'maui-demo' && h.id === 'puente-romano-marbella')
  )

  if (!hotel || hotel.published === false) {
    notFound()
  }

  return (
    <main className="h-dvh w-full overflow-hidden bg-ink">
      <SwipeFeed
        places={toPlaces(hotel)}
        hotelName={hotel.name}
        hotelWelcomePosition={hotel.welcomePosition || 'top-right'}
        hotelWelcomeImage={hotel.welcomeEnabled === false ? undefined : (hotel.welcomeImage || (hotel.id === 'the-vineta' ? 'https://images.eu.ctfassets.net/og3b0tarlg4b/4o3PRgWdavmWcwthJjQKWC/e0aa3b8a59b96151f179c8891cc0b631/Via_Tolila_-_8385_P.png?fit=fill&fm=png&h=2380&w=3200' : undefined))}
        hotelWelcomeLogo={hotel.welcomeLogo}
        hotelWelcomeText={hotel.welcomeText}
        hotelWelcomeDisplayMode={hotel.welcomeDisplayMode}
      />
    </main>
  )
}
