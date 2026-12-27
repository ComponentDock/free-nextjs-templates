import { BlogGrid } from '../components/BlogGrid'
import { FeaturedPosts } from '../components/FeaturedPosts'
import { Footer } from '../components/Footer'
import { Navbar } from '../components/Navbar'
import { PopularTags } from '../components/PopularTags'
import { skipLabel } from '../data'

/** Sonder — lifestyle blog template. Section order mirrors the reference
 *  1:1: dark page header → featured posts → masonry blog grid (+ pagination)
 *  → popular posts + tags → dark footer. */
export default function Page() {
  return (
    <div className="min-h-screen bg-white font-sans text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-brand focus:px-4 focus:py-2 focus:text-white"
      >
        {skipLabel}
      </a>
      <Navbar />
      <main id="main">
        <FeaturedPosts />
        <BlogGrid />
        <PopularTags />
      </main>
      <Footer />
    </div>
  )
}
