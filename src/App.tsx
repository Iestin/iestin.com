import Footer from './components/Footer';
import Navbar from './components/Navbar';
import About from './sections/About';
import Experience from './sections/Experience';
import Gallery from './sections/Gallery';
import Home from './sections/Home';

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
