import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Marquee from '@/components/Marquee'
import About from '@/components/About'
import Services from '@/components/Services'
import Portfolio from '@/components/Portfolio'
import Testimonials from '@/components/Testimonials'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import { SiteProvider } from '@/components/SiteProvider'
import { getContent } from '@/lib/content'

export const instant = false
export default async function Home() {
  const { items, reviews, settings } = await getContent()
  return (
    <SiteProvider settings={settings}>
      <div id="top" className="min-h-screen overflow-x-hidden bg-white font-sans text-ink">
        <Navbar />
        <main>
          <Hero />
          <Marquee />
          <About />
          <Services />
          <Portfolio items={items} />
          <Testimonials reviews={reviews} />
          <Contact />
        </main>
        <Footer />
      </div>
    </SiteProvider>
  )
}
