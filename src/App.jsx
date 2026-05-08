import { Routes, Route } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Helmet } from 'react-helmet-async';

// Layout
import Layout from './components/Layout';
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import Contact from './pages/Contact';
import About from './pages/About';
import Medicare from './pages/Medicare';
import ScrollToTop from './components/ScrollToTop';
import LanguageSelector from './components/LanguageSelector';
import FloatingAssistant from './components/FloatingAssistant';

// Pages (placeholders for now)
const NotFound = () => <div>404 - Not Found</div>;

function App() {
  const { t, i18n } = useTranslation();

  return (
    <>
      <FloatingAssistant />
      <LanguageSelector />
      <ScrollToTop />
      <Helmet>
        <html lang={i18n.language} />
        <title>{t('hero.title')}</title>
        <meta name="description" content={t('hero.subtitle')} />
      </Helmet>
      
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="portfolio" element={<Portfolio />} />
          <Route path="medicare" element={<Medicare />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
