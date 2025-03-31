import React, { useState } from 'react';
import { galleryData, GalleryItem } from '../data/gallery';
import './Gallery.css';

function Gallery({ id }: { id: string }) {
  const [filter, setFilter] = useState('all');
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const filteredItems =
    filter === 'all'
      ? galleryData
      : galleryData.filter(item => item.categories.includes(filter as any));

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
              className={`filter-btn ${filter === category ? 'active' : ''}`}
              onClick={() => setFilter(category)}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>
        <div className="gallery-grid">
          {filteredItems.map(item => (
            <div key={item.id} className="gallery-item show" onClick={() => openModal(item)}>
              <img src={item.imageUrl} alt={item.title} />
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
            </div>
          ))}
        </div>
      </div>

      {selectedImage && (
        <div className={`modal ${selectedImage ? 'show' : ''}`} onClick={closeModal}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <span className="close-modal" onClick={closeModal}>
              &times;
            </span>
            <div className="modal-image-container">
              <img src={selectedImage.imageUrl} alt={selectedImage.title} className="modal-image" />
              <div className="expand-button" onClick={() => setIsFullscreen(true)}>
                <i className="fas fa-expand"></i>
              </div>
            </div>
            <div className="modal-info">
              <h3 className="modal-title">{selectedImage.title}</h3>
              <p className="modal-description">{selectedImage.description}</p>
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
          >
            <img
              src={selectedImage.imageUrl}
              alt={selectedImage.title}
              className="fullscreen-image"
            />
            <span className="close-fullscreen" onClick={() => setIsFullscreen(false)}>
              &times;
            </span>
          </div>
        </div>
      )}
    </section>
  );
}

export default Gallery;
