import { EditorPicks } from '../components/EditorPicks'
import { FashionNews } from '../components/FashionNews'
import { FeaturedGrid } from '../components/FeaturedGrid'
import { Footer } from '../components/Footer'
import { HeaderTop } from '../components/HeaderTop'
import { Navbar } from '../components/Navbar'
import { TravelNews } from '../components/TravelNews'

export default function Page() {
  return (
    <div className="bg-white font-sans text-body">
      <header>
        <HeaderTop />
        <Navbar />
      </header>
      <main>
        <FeaturedGrid />
        <EditorPicks />
        <TravelNews />
        <FashionNews />
      </main>
      <Footer />
    </div>
  )
}
