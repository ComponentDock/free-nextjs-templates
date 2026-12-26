import { BlogSection } from '../components/BlogSection'
import { Footer } from '../components/Footer'
import { Hero } from '../components/Hero'
import { Navbar } from '../components/Navbar'

export default function Page() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <BlogSection />
      </main>
      <Footer />
    </div>
  )
}
