import { useState } from 'react';
import './Gallery.css';

function Gallery() {
    const [filter, setFilter] = useState('all');

    return (
        <section className="gallery">
            <div className="container">
                <h2>Photo Gallery</h2>
                <div className="gallery-filters">
                    <button
                        className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                        onClick={() => setFilter('all')}
                    >
                        All
                    </button>
                    <button
                        className={`filter-btn ${filter === 'nature' ? 'active' : ''}`}
                        onClick={() => setFilter('nature')}
                    >
                        Nature
                    </button>
                    <button
                        className={`filter-btn ${filter === 'wildlife' ? 'active' : ''}`}
                        onClick={() => setFilter('wildlife')}
                    >
                        Wildlife
                    </button>
                    <button
                        className={`filter-btn ${filter === 'landscapes' ? 'active' : ''}`}
                        onClick={() => setFilter('landscapes')}
                    >
                        Landscapes
                    </button>
                    <button
                        className={`filter-btn ${filter === 'architecture' ? 'active' : ''}`}
                        onClick={() => setFilter('architecture')}
                    >
                        Architecture
                    </button>
                    <button
                        className={`filter-btn ${filter === 'misc' ? 'active' : ''}`}
                        onClick={() => setFilter('misc')}
                    >
                        Misc
                    </button>
                </div>
                <div className="gallery-grid">
                    {/* Gallery items will be populated dynamically */}
                </div>
            </div>
        </section>
    );
}

export default Gallery; 