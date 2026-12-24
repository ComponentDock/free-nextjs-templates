import { Navbar } from '../components/Navbar'
import { HeroSlider } from '../components/HeroSlider'
import { BlogList } from '../components/BlogList'
import { Pagination } from '../components/Pagination'
import { Sidebar } from '../components/Sidebar'
import { InstagramStrip } from '../components/InstagramStrip'
import { Footer } from '../components/Footer'
import { BackToTop } from '../components/BackToTop'

/**
 * Feature — editorial lifestyle blog. Section order matches the React twin
 * 1:1: navbar → hero slider → [blog feed + pagination] / sidebar →
 * Instagram strip → footer → back-to-top. The twin's `App` held no shared
 * state (its only effect set `document.title`), so this page is a plain
 * server component; the title lives in the `metadata` export of
 * `layout.tsx`.
 */
export default function Page() {
  return (
    <div className="min-h-screen bg-white font-sans text-ink-body transition-colors dark:bg-gray-950 dark:text-gray-200">
      <Navbar />
      <HeroSlider />
      <main className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <div className="grid gap-16 py-20 lg:grid-cols-[2fr_1fr] lg:gap-12">
          <div className="min-w-0">
            <BlogList />
            <Pagination />
          </div>
          <Sidebar />
        </div>
      </main>
      <InstagramStrip />
      <Footer />
      <BackToTop />
    </div>
  )
}
