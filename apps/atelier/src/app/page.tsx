import { Navbar } from '../components/Navbar'
import { Categories } from '../components/Categories'
import { NewProduct } from '../components/NewProduct'
import { Banner } from '../components/Banner'
import { Trend } from '../components/Trend'
import { Discount } from '../components/Discount'
import { Services } from '../components/Services'
import { Instagram } from '../components/Instagram'
import { Footer } from '../components/Footer'

/* Atelier — fashion e-commerce storefront, recreation of the reference
   design. Section order (1:1): navbar → category tiles → NEW PRODUCT grid →
   banner carousel → trend tabs → discount band → services → instagram strip
   → footer.

   The document title lives in the `metadata` export of
   `src/app/layout.tsx` (static export has no runtime `document.title` —
   the twin's index.html `<title>`/description are expressed as metadata);
   all interactive state (navbar dark-mode toggle + mobile menu, banner
   carousel, trend tabs, discount countdown, newsletter form) stays inside
   the five client components (`Navbar`, `Banner`, `Trend`, `Discount`,
   `Footer`), exactly like the twin's component tree. Every other section
   has no client-only APIs and stays a server component. */
export default function Page() {
  return (
    <div className="font-sans text-muted">
      <Navbar />
      <main>
        <Categories />
        <NewProduct />
        <Banner />
        <Trend />
        <Discount />
        <Services />
        <Instagram />
      </main>
      <Footer />
    </div>
  )
}
