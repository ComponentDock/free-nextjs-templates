import { Navbar } from '../components/Navbar'
import { HeroSlider } from '../components/HeroSlider'
import { FeaturedCategories } from '../components/FeaturedCategories'
import { ProductGrid } from '../components/ProductGrid'
import { OfferBand } from '../components/OfferBand'
import { SubscribeBand } from '../components/SubscribeBand'
import { ClientLogos } from '../components/ClientLogos'
import { Footer } from '../components/Footer'
import { BEST_SELLERS, BEST_SELLERS_TITLE, PRODUCTS, SHOP_TITLE } from '../data'

/* Settle — single-page furniture-shop layout. Section order (1:1 with the
   design): navbar → hero slider → featured category → "awesome shop" grid →
   offer band → best sellers → subscribe band → client logos → footer.

   The document title lives in the `metadata` export of
   `src/app/layout.tsx` (static export has no runtime `document.title` —
   the twin's index.html `<title>`/description are expressed as metadata);
   all interactive state (navbar dark-mode toggle, hero slide index,
   subscribe + footer newsletter forms) stays inside the four client
   components (`Navbar`, `HeroSlider`, `SubscribeBand`, `Footer`), exactly
   like the twin's component tree. Every other section has no client-only
   APIs and stays a server component. */

export default function Page() {
  return (
    <div className="font-sans text-body">
      <Navbar />
      <main>
        <HeroSlider />
        <FeaturedCategories />
        <ProductGrid title={SHOP_TITLE} products={PRODUCTS} />
        <OfferBand />
        <ProductGrid title={BEST_SELLERS_TITLE} products={BEST_SELLERS} />
        <SubscribeBand />
        <ClientLogos />
      </main>
      <Footer />
    </div>
  )
}
