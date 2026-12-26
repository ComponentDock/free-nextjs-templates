import { BlogSection } from '../components/BlogSection'
import { FeaturedSplit } from '../components/FeaturedSplit'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { HeroSlider } from '../components/HeroSlider'
import { IntroTeasers } from '../components/IntroTeasers'
import { Newsletter } from '../components/Newsletter'
import { VideoPromo } from '../components/VideoPromo'

export default function Page() {
  return (
    <div className="bg-white font-sans text-[#111]">
      <Header />
      <main>
        <HeroSlider />
        <IntroTeasers />
        <BlogSection />
        <VideoPromo />
        <FeaturedSplit />
        <Newsletter />
      </main>
      <Footer />
    </div>
  )
}
