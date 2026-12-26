import { Brands } from '../components/Brands'
import { Footer } from '../components/Footer'
import { Hero } from '../components/Hero'
import { Navbar } from '../components/Navbar'
import { PopularOrders } from '../components/PopularOrders'
import { Services } from '../components/Services'
import { Testimonials } from '../components/Testimonials'
import { VideoBanner } from '../components/VideoBanner'

export default function Page() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <VideoBanner />
        <PopularOrders />
        <Testimonials />
        <Brands />
      </main>
      <Footer />
    </div>
  )
}
