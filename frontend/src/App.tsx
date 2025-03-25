import { Routes, Route } from 'react-router-dom';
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
                <About />
                <Experience />
                <Gallery />
                <Footer />
                {/* <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/experience" element={<Experience />} />
                    <Route path="/gallery" element={<Gallery />} />
                </Routes> */}
            </main>
        </div>
    );
}

export default App; 