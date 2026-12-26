import { BlogSection } from '../components/BlogSection'
import { Footer } from '../components/Footer'
import { Hero } from '../components/Hero'
import { Intro } from '../components/Intro'
import { Navbar } from '../components/Navbar'

export default function Page() {
  return (
    <div className="bg-white font-sans text-body">
      <Navbar />
      <main>
        <Hero />
        <Intro />
        <BlogSection />
      </main>
      <Footer />
    </div>
  )
}
