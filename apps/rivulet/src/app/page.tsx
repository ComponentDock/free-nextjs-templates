import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { Hero } from '../components/Hero'
import { PostSection } from '../components/PostSection'
import { Testimonials } from '../components/Testimonials'
import { posts } from '../data'

export default function Page() {
  return (
    <div className="bg-navy font-sans text-white">
      <Header />
      <main>
        <Hero />
        {posts.map((post) => (
          <PostSection key={post.seed} post={post} />
        ))}
        <Testimonials />
      </main>
      <Footer />
    </div>
  )
}
