import Navbar from './components/Navbar';
import Home from './sections/Home';
import About from './sections/About';
import Experience from './sections/Experience';
import Gallery from './sections/Gallery';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Home />
        <About id="about" />
        <Experience id="experience" />
        <Gallery id="gallery" />
        <Footer />
      </main>
    </div>
  );
}

export default App;
