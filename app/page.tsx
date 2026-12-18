import { FaqContactSection } from '@/components/landing/faq-contact-section'
import { HeroSection } from '@/components/landing/hero-section'
import { HighlightsSection } from '@/components/landing/highlights-section'
import { SiteFooter } from '@/components/landing/site-footer'
import { SiteNavbar } from '@/components/landing/site-navbar'
import { WhatsAppFloat } from '@/components/landing/whatsapp-float'

export default function Page() {
  return (
    <>
      <SiteNavbar />
      <main>
        <HeroSection />
        <HighlightsSection />
        <FaqContactSection />
      </main>
      <SiteFooter />
      <WhatsAppFloat />
    </>
  )
}
