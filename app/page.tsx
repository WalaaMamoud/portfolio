import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Work from '@/components/Work';
import Numbers from '@/components/Numbers';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import WhatsappFab from '@/components/WhatsappFab';
import BackToTop from '@/components/BackToTop';
import SiteEffects from '@/components/SiteEffects';

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Work />
        <Numbers />
      </main>
      <Contact />
      <Footer />
      <WhatsappFab />
      <BackToTop />
      <SiteEffects />
    </>
  );
}
