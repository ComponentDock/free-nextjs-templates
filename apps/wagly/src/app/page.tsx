import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { About } from '../components/About'
import { Team } from '../components/Team'
import { Breeds } from '../components/Breeds'
import { Blog } from '../components/Blog'
import { Footer } from '../components/Footer'

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-gray-900 transition-colors dark:bg-gray-950 dark:text-white">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Team />
        <Breeds />
        <Blog />
      </main>
      <Footer />
    </div>
  )
}
