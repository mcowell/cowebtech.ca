import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { SelectedWork } from './components/SelectedWork';
import { Services } from './components/Services';
import { Skills } from './components/Skills';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <SelectedWork />
        <Skills />
        <Services />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
