import Header from '@/compoents/Header';
import { Footer } from '@/compoents/Footer';
import CookieConsent from '@/compoents/CookieConsent';

export default function PublicLayout({ children }) {
  return (
    <>
      <Header />
      <div className="box-border caret-transparent hidden"></div>
      <main className="min-h-screen">
        {children}
      </main>
      <Footer />
      <div className="box-border caret-transparent"></div>
      <div className="box-border caret-transparent">
        <div className="fixed bg-black/50 box-border caret-transparent hidden h-full w-full z-[2147483646] overflow-hidden left-0 inset-y-0"></div>
        <CookieConsent />
      </div>
    </>
  );
}

