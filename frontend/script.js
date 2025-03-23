// Sample gallery images (replace with your own images)
const galleryImages = [
    {
        src: 'images/gallery/EstesParkCO.jpg',
        alt: 'Estes Park Mountain View',
        title: 'Rocky Mountain Majesty',
        description: 'A breathtaking view of the Rocky Mountains captured in Estes Park, Colorado. The snow-capped peaks rise majestically against the sky, framed by the natural pine forest.',
        categories: ['landscapes', 'nature']
    }
];

// Create modal HTML
const modal = document.createElement('div');
modal.className = 'modal';
modal.innerHTML = `
    <div class="modal-content">
        <span class="close-modal">&times;</span>
        <div class="modal-image-container">
            <img src="" alt="" class="modal-image">
            <div class="expand-button">
                <i class="fas fa-expand"></i>
            </div>
        </div>
        <div class="modal-info">
            <h3 class="modal-title"></h3>
            <p class="modal-description"></p>
            <div class="modal-tags"></div>
        </div>
    </div>
    <div class="fullscreen-view">
        <img src="" alt="" class="fullscreen-image">
        <span class="close-fullscreen">&times;</span>
    </div>
`;
document.body.appendChild(modal);

// Populate gallery with items
function populateGallery() {
    const galleryGrid = document.querySelector('.gallery-grid');
    galleryGrid.innerHTML = ''; // Clear existing items
    
    galleryImages.forEach((image, index) => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.setAttribute('data-categories', image.categories.join(','));
        
        // Create image overlay for hover effect
        const overlay = document.createElement('div');
        overlay.className = 'image-overlay';
        overlay.innerHTML = `
            <h3>${image.title || image.alt}</h3>
        `;
        
        const img = document.createElement('img');
        img.src = image.src;
        img.alt = image.alt;
        
        const categoryTags = document.createElement('div');
        categoryTags.className = 'category-tags';
        image.categories.forEach(category => {
            const tag = document.createElement('span');
            tag.className = 'category-tag';
            tag.textContent = category;
            categoryTags.appendChild(tag);
        });
        
        galleryItem.appendChild(img);
        galleryItem.appendChild(overlay);
        galleryItem.appendChild(categoryTags);
        galleryGrid.appendChild(galleryItem);
        
        // Add click event for modal
        galleryItem.addEventListener('click', () => openModal(image));
        
        // Add animation delay based on index
        setTimeout(() => {
            galleryItem.classList.add('show');
        }, 100 * index);
    });
}

// Modal functions
function openModal(image) {
    const modal = document.querySelector('.modal');
    const modalImg = modal.querySelector('.modal-image');
    const fullscreenImg = modal.querySelector('.fullscreen-image');
    const modalTitle = modal.querySelector('.modal-title');
    const modalDescription = modal.querySelector('.modal-description');
    const modalTags = modal.querySelector('.modal-tags');
    
    modalImg.src = image.src;
    modalImg.alt = image.alt;
    fullscreenImg.src = image.src;
    fullscreenImg.alt = image.alt;
    modalTitle.textContent = image.title || image.alt;
    modalDescription.textContent = image.description || '';
    modalTags.innerHTML = image.categories.map(category => 
        `<span class="tag">${category}</span>`
    ).join('');
    
    modal.classList.add('show');
    document.body.style.overflow = 'hidden'; // Prevent scrolling when modal is open

    // Add fullscreen functionality
    const expandButton = modal.querySelector('.expand-button');
    const fullscreenView = modal.querySelector('.fullscreen-view');
    const closeFullscreen = modal.querySelector('.close-fullscreen');

    expandButton.onclick = (e) => {
        e.stopPropagation();
        fullscreenView.classList.add('show');
    };

    closeFullscreen.onclick = (e) => {
        e.stopPropagation();
        fullscreenView.classList.remove('show');
    };

    fullscreenView.onclick = () => {
        fullscreenView.classList.remove('show');
    };

    fullscreenImg.onclick = () => {
        fullscreenView.classList.remove('show');
    };
}

// Close modal when clicking close button or outside the modal
document.querySelector('.close-modal').addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
});

function closeModal() {
    const modal = document.querySelector('.modal');
    modal.classList.remove('show');
    document.body.style.overflow = ''; // Restore scrolling
}

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

// Filter gallery items
function filterGallery(category) {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        const itemCategories = item.getAttribute('data-categories').split(',');
        
        if (category === 'all' || itemCategories.includes(category)) {
            item.style.display = 'block';
            setTimeout(() => {
                item.classList.add('show');
            }, 50);
        } else {
            item.classList.remove('show');
            setTimeout(() => {
                item.style.display = 'none';
            }, 500); // Match the transition duration
        }
    });
}

// Handle filter button clicks
document.querySelectorAll('.filter-btn').forEach(button => {
    button.addEventListener('click', () => {
        // Update active button
        document.querySelector('.filter-btn.active').classList.remove('active');
        button.classList.add('active');
        
        // Filter gallery
        const category = button.getAttribute('data-filter');
        filterGallery(category);
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});

// Add animation to experience cards on scroll
const observerOptions = {
    threshold: 0.2
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.experience-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'all 0.6s ease-out';
    observer.observe(card);
});

// Initialize gallery when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    populateGallery();
});

function createModal(image) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    
    const modalContent = document.createElement('div');
    modalContent.className = 'modal-content';
    
    const closeButton = document.createElement('span');
    closeButton.className = 'close-modal';
    closeButton.innerHTML = '×';
    closeButton.onclick = () => modal.classList.remove('show');
    
    const imageContainer = document.createElement('div');
    imageContainer.className = 'modal-image-container';
    
    const modalImage = document.createElement('img');
    modalImage.className = 'modal-image';
    modalImage.src = image.src;
    modalImage.alt = image.title;
    
    // Create expand button
    const expandButton = document.createElement('div');
    expandButton.className = 'expand-button';
    const expandIcon = document.createElement('div');
    expandIcon.className = 'expand-icon';
    expandButton.appendChild(expandIcon);
    
    // Create fullscreen view
    const fullscreenView = document.createElement('div');
    fullscreenView.className = 'fullscreen-view';
    
    const fullscreenImage = document.createElement('img');
    fullscreenImage.className = 'fullscreen-image';
    fullscreenImage.src = image.src;
    fullscreenImage.alt = image.title;
    
    const closeFullscreen = document.createElement('span');
    closeFullscreen.className = 'close-fullscreen';
    closeFullscreen.innerHTML = '×';
    
    // Add fullscreen functionality
    expandButton.onclick = (e) => {
        e.stopPropagation();
        fullscreenView.classList.add('show');
    };
    
    closeFullscreen.onclick = (e) => {
        e.stopPropagation();
        fullscreenView.classList.remove('show');
    };
    
    fullscreenView.onclick = () => {
        fullscreenView.classList.remove('show');
    };
    
    fullscreenImage.onclick = () => {
        fullscreenView.classList.remove('show');
    };
    
    const modalInfo = document.createElement('div');
    modalInfo.className = 'modal-info';
    
    const title = document.createElement('h3');
    title.className = 'modal-title';
    title.textContent = image.title;
    
    const description = document.createElement('p');
    description.className = 'modal-description';
    description.textContent = image.description;
    
    const tags = document.createElement('div');
    tags.className = 'modal-tags';
    image.categories.forEach(category => {
        const tag = document.createElement('span');
        tag.className = 'tag';
        tag.textContent = category;
        tags.appendChild(tag);
    });
    
    imageContainer.appendChild(modalImage);
    imageContainer.appendChild(expandButton);
    modalContent.appendChild(closeButton);
    modalContent.appendChild(imageContainer);
    modalInfo.appendChild(title);
    modalInfo.appendChild(description);
    modalInfo.appendChild(tags);
    modalContent.appendChild(modalInfo);
    modal.appendChild(modalContent);
    
    // Add fullscreen elements
    fullscreenView.appendChild(fullscreenImage);
    fullscreenView.appendChild(closeFullscreen);
    modal.appendChild(fullscreenView);
    
    document.body.appendChild(modal);
    
    // Show modal with a slight delay to ensure smooth animation
    requestAnimationFrame(() => {
        modal.classList.add('show');
    });
    
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('show');
        }
    });
    
    // Close modal with escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            modal.classList.remove('show');
            fullscreenView.classList.remove('show');
        }
    });
} 