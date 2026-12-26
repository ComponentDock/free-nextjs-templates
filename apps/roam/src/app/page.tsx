import { BackToTop } from '../components/BackToTop'
import { CategoryCarousel } from '../components/CategoryCarousel'
import { Footer } from '../components/Footer'
import { Hero } from '../components/Hero'
import { LatestPosts } from '../components/LatestPosts'
import { Navbar } from '../components/Navbar'
import { PlacesGrid } from '../components/PlacesGrid'
import { PopularPosts } from '../components/PopularPosts'

export default function Page() {
  return (
    <div className="min-h-screen bg-white font-sans text-body">
      <Navbar />
      <main>
        <Hero />
        <CategoryCarousel />
        <LatestPosts />
        <PlacesGrid />
        <PopularPosts />
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}
