import OnionViewer from './components/OnionViewer';
import './App.css';

function App() {
  return (
    <main className="app">

      <header className="header">
        <h1>NEWGREEN FARM</h1>
        <p>Elementaita, Nakuru, Kenya</p>
      </header>

      <section className="hero">

        <h2>Discover Our Bulb Onions</h2>

        <p>
          Explore our produce through an interactive
          3D experience.
        </p>

        <OnionViewer />

        <p className="viewer-instructions">
          Drag to rotate · Scroll to zoom
        </p>

      </section>

    </main>
  );
}

export default App;