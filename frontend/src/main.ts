import type { ImageMetadata, GalleryState } from '@/types/gallery';
import { filterImagesByCategories, getAllCategories, formatDate, fetchGalleryImages } from '@/utils/gallery';

class Gallery {
  private state: GalleryState = {
    images: [],
    selectedCategories: new Set<string>(),
    isModalOpen: false,
    currentImage: null
  };

  private elements = {
    filters: document.querySelector('.gallery-filters') as HTMLDivElement,
    grid: document.querySelector('.gallery-grid') as HTMLDivElement,
    modal: document.querySelector('#modal') as HTMLDivElement,
    modalImage: document.querySelector('.modal-image') as HTMLImageElement,
    modalTitle: document.querySelector('.modal-title') as HTMLHeadingElement,
    modalDescription: document.querySelector('.modal-description') as HTMLParagraphElement,
    modalTags: document.querySelector('.modal-tags') as HTMLDivElement,
    modalDate: document.querySelector('.modal-date') as HTMLParagraphElement,
    modalLocation: document.querySelector('.modal-location') as HTMLParagraphElement,
    closeButton: document.querySelector('.close-button') as HTMLSpanElement
  };

  constructor() {
    this.initialize();
  }

  private async initialize(): Promise<void> {
    try {
      this.state.images = await fetchGalleryImages();
      this.setupEventListeners();
      this.renderFilters();
      this.renderGallery();
    } catch (error) {
      console.error('Failed to initialize gallery:', error);
    }
  }

  private setupEventListeners(): void {
    this.elements.filters.addEventListener('click', (e) => {
      const target = e.target as HTMLElement;
      if (target.classList.contains('filter-btn')) {
        const category = target.dataset.filter;
        if (category === 'all') {
          this.state.selectedCategories.clear();
        } else if (category) {
          if (this.state.selectedCategories.has(category)) {
            this.state.selectedCategories.delete(category);
          } else {
            this.state.selectedCategories.add(category);
          }
        }
        this.updateFilterButtons();
        this.renderGallery();
      }
    });

    this.elements.grid.addEventListener('click', (e) => {
      const target = e.target as HTMLElement;
      const galleryItem = target.closest('.gallery-item') as HTMLElement;
      if (galleryItem) {
        const imageId = galleryItem.dataset.id;
        const image = this.state.images.find(img => img.id === imageId);
        if (image) {
          this.openModal(image);
        }
      }
    });

    this.elements.closeButton.addEventListener('click', () => this.closeModal());
    this.elements.modal.addEventListener('click', (e) => {
      if (e.target === this.elements.modal) {
        this.closeModal();
      }
    });
  }

  private renderFilters(): void {
    const categories = getAllCategories(this.state.images);
    const filterButtons = [
      '<button class="filter-btn active" data-filter="all">All</button>',
      ...categories.map(category => 
        `<button class="filter-btn" data-filter="${category}">${category}</button>`
      )
    ];
    this.elements.filters.innerHTML = filterButtons.join('');
  }

  private updateFilterButtons(): void {
    const buttons = this.elements.filters.querySelectorAll('.filter-btn');
    buttons.forEach(button => {
      const category = (button as HTMLElement).dataset.filter;
      if (category === 'all') {
        button.classList.toggle('active', this.state.selectedCategories.size === 0);
      } else if (category) {
        button.classList.toggle('active', this.state.selectedCategories.has(category));
      }
    });
  }

  private renderGallery(): void {
    const filteredImages = filterImagesByCategories(this.state.images, this.state.selectedCategories);
    const galleryItems = filteredImages.map(image => `
      <div class="gallery-item" data-id="${image.id}">
        <img src="${image.url}" alt="${image.title}">
        <div class="gallery-item-info">
          <h3>${image.title}</h3>
          <div class="gallery-item-categories">
            ${image.categories.map(category => 
              `<span class="category-tag">${category}</span>`
            ).join('')}
          </div>
        </div>
      </div>
    `);
    this.elements.grid.innerHTML = galleryItems.join('');
  }

  private openModal(image: ImageMetadata): void {
    this.state.isModalOpen = true;
    this.state.currentImage = image;
    
    this.elements.modalImage.src = image.url;
    this.elements.modalImage.alt = image.title;
    this.elements.modalTitle.textContent = image.title;
    this.elements.modalDescription.textContent = image.description;
    
    const tags = image.categories.map(category => 
      `<span class="modal-tag">${category}</span>`
    ).join('');
    this.elements.modalTags.innerHTML = tags;
    
    this.elements.modalDate.textContent = `Taken on ${formatDate(image.uploadDate)}`;
    
    if (image.location?.name) {
      this.elements.modalLocation.textContent = `Location: ${image.location.name}`;
      this.elements.modalLocation.style.display = 'block';
    } else {
      this.elements.modalLocation.style.display = 'none';
    }
    
    this.elements.modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  private closeModal(): void {
    this.state.isModalOpen = false;
    this.state.currentImage = null;
    this.elements.modal.classList.remove('open');
    document.body.style.overflow = '';
  }
}

// Initialize the gallery when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new Gallery();
}); 