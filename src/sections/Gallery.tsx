import { useState } from 'react';
import { GalleryItem, galleryData } from '../data/gallery';
import './Gallery.css';

function Gallery({ id }: { id: string }) {
  const [filter, setFilter] = useState('all');
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const filteredItems =
    filter === 'all'
      ? galleryData
      : galleryData.filter(item =>
          item.categories.includes(filter as GalleryItem['categories'][0]),
        );

  const openModal = (image: GalleryItem) => {
    setSelectedImage(image);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedImage(null);
    setIsFullscreen(false);
    document.body.style.overflow = '';
  };

  return (
    <section id={id} className="section">
      <div className="container">
        <h2>Photo Gallery</h2>
        <div className="gallery-filters">
          {['all', 'nature', 'wildlife', 'landscapes', 'architecture', 'misc'].map(category => (
            <button
              key={category}
              type="button"
              className={`filter-btn ${filter === category ? 'active' : ''}`}
              onClick={() => setFilter(category)}
              aria-pressed={filter === category}
              aria-label={`Filter by ${category} category`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>
        <div className="gallery-grid">
          {filteredItems.map(item => (
            <button
              key={item.id}
              type="button"
              className="gallery-item show"
              onClick={() => openModal(item)}
              onKeyDown={e => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openModal(item);
                }
              }}
              aria-label={`View ${item.title} in modal`}
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                loading="lazy"
                onError={e => {
                  const target = e.target as HTMLImageElement;
                  target.src =
                    'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjYwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjBmMGYwIi8+CiAgPHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIyNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlIFVuYXZhaWxhYmxlPC90ZXh0Pgo8L3N2Zz4K';
                  target.alt = `${item.title} - Image unavailable`;
                }}
              />
              <div className="image-overlay">
                <h3>{item.title}</h3>
              </div>
              <div className="category-tags">
                {item.categories.map(cat => (
                  <span key={cat} className="category-tag">
                    {cat}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedImage && (
        <div
          className={`modal ${selectedImage ? 'show' : ''}`}
          onClick={closeModal}
          onKeyDown={e => {
            if (e.key === 'Escape') {
              closeModal();
            }
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          aria-describedby="modal-description"
        >
          <div
            className="modal-content"
            onClick={e => e.stopPropagation()}
            onKeyDown={e => {
              e.stopPropagation();
            }}
          >
            <button
              type="button"
              className="close-modal"
              onClick={closeModal}
              onKeyDown={e => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  closeModal();
                }
              }}
              aria-label="Close modal"
            >
              &times;
            </button>
            <div className="modal-image-container">
              <img
                src={selectedImage.imageUrl}
                alt={selectedImage.title}
                className="modal-image"
                loading="lazy"
                onError={e => {
                  const target = e.target as HTMLImageElement;
                  target.src =
                    'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjYwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjBmMGYwIi8+CiAgPHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIyNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlIFVuYXZhaWxhYmxlPC90ZXh0Pgo8L3N2Zz4K';
                  target.alt = `${selectedImage.title} - Image unavailable`;
                }}
              />
              <button
                type="button"
                className="expand-button"
                onClick={() => setIsFullscreen(true)}
                onKeyDown={e => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setIsFullscreen(true);
                  }
                }}
                aria-label="View image in fullscreen"
              >
                <i className="fas fa-expand" />
              </button>
            </div>
            <div className="modal-info">
              <h3 id="modal-title" className="modal-title">
                {selectedImage.title}
              </h3>
              <p id="modal-description" className="modal-description">
                {selectedImage.description}
              </p>
              <div className="modal-tags">
                {selectedImage.categories.map(cat => (
                  <span key={cat} className="tag">
                    {cat}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div
            className={`fullscreen-view ${isFullscreen ? 'show' : ''}`}
            onClick={() => setIsFullscreen(false)}
            onKeyDown={e => {
              if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setIsFullscreen(false);
              }
            }}
            role="button"
            tabIndex={0}
            aria-label="Close fullscreen view"
          >
            <img
              src={selectedImage.imageUrl}
              alt={selectedImage.title}
              className="fullscreen-image"
              onError={e => {
                const target = e.target as HTMLImageElement;
                target.src =
                  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjYwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjBmMGYwIi8+CiAgPHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIyNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlIFVuYXZhaWxhYmxlPC90ZXh0Pgo8L3N2Zz4K';
                target.alt = `${selectedImage.title} - Image unavailable`;
              }}
            />
            <button
              type="button"
              className="close-fullscreen"
              onClick={() => setIsFullscreen(false)}
              onKeyDown={e => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setIsFullscreen(false);
                }
              }}
              aria-label="Close fullscreen view"
            >
              &times;
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default Gallery;
