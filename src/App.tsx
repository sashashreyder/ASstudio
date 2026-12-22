import { About } from "./components/About";
import { Footer } from "./components/Footer";
import { Goods } from "./components/Goods";
import { Hero } from "./components/Hero";
import { KofiWidget } from "./components/KofiWidget";
import { Navbar } from "./components/Navbar";
import { Portfolio } from "./components/Portfolio";
import { Process } from "./components/Process";
import { Services } from "./components/Services";
import { LanguageProvider, useLanguage } from "./i18n/LanguageContext";
import { ThemeProvider } from "./theme/ThemeContext";

function Site() {
  const { t } = useLanguage();

  return (
    <div className="site">
      <a className="skip-link" href="#content">
        {t.nav.skip}
      </a>
      <div className="site-frame">
        <Navbar />
        <main id="content" tabIndex={-1}>
          <Hero />
          <Services />
          <Portfolio />
          <About />
          <Goods />
          <Process />
        </main>
        <Footer />
        <KofiWidget />
      </div>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <Site />
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
