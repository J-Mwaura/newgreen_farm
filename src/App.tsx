import OnionViewer from './components/OnionViewer';
import AboutSection from './components/sections/AboutSection';

import './App.css';
import ProduceSection from './components/sections/ProduceSection';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';

function App() {

  return (
    <div className="app">

      <Header />

      {/* Website header */}
      <header className="header">

        <h1>NEWGREEN FARM</h1>

        <p>Elementaita, Nakuru, Kenya</p>

      </header>

      {/* Main website content */}
      <main>

        {/* Interactive onion hero section */}
        <section id="home" className="hero">

          <h2>Discover Our Bulb Onions</h2>

          <p>
            Explore our produce through an interactive
            3D experience.
          </p>

          <OnionViewer />

          <p className="viewer-instructions">
            Drag to rotate · Scroll or pinch to zoom
          </p>

        </section>

        {/* About Newgreen Farm */}
        <AboutSection />
        <ProduceSection />

      </main>
      <Footer />

    </div>
  );
}

export default App;