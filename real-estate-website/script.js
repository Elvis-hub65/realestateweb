// Modal functions
function openModal(modalId) {
    document.getElementById(modalId).style.display = 'block';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// Close modals when clicking outside
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
}

// Make properties global for use across pages
window.properties = [
    {
        id: 1,
        title: 'Modern Beach House',
        price: '$850,000',
        location: 'Miami Beach, FL',
        type: 'House',
        beds: 4,
        baths: 3,
        image: '/real-estate-website/images/modern.jpg'
    },
    {
        id: 2,
        title: 'Luxury Downtown Condo',
        price: '$1,200,000',
        location: 'New York City, NY',
        type: 'Apartment',
        beds: 3,
        baths: 2,
        image: '/real-estate-website/images/luxury.avif'
    },
    {
        id: 3,
        title: 'Spacious Family Home',
        price: '$650,000',
        location: 'Suburban Austin, TX',
        type: 'House',
        beds: 5,
        baths: 4,
        image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=90&fm=auto'
    },
    {
        id: 4,
        title: 'Cozy Cottage Retreat',
        price: '$420,000',
        location: 'Lake Tahoe, CA',
        type: 'House',
        beds: 3,
        baths: 2,
        image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=90&fm=auto'
    },
    {
        id: 5,
        title: 'Modern Villa Estate',
        price: '$2,500,000',
        location: 'Beverly Hills, CA',
        type: 'Villa',
        beds: 5,
        baths: 6,
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=90&fm=auto'
    },
    {
        id: 6,
        title: 'Mountain Villa Retreat',
        price: '$1,800,000',
        location: 'Aspen, CO',
        type: 'Villa',
        beds: 6,
        baths: 5,
        image: '/real-estate-website/images/retreat.avif'
    },
    {
        id: 7,
        title: 'Urban Loft Apartment',
        price: '$950,000',
        location: 'Chicago, IL',
        type: 'Apartment',
        beds: 2,
        baths: 2,
        image: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=90&fm=auto'
    },
    {
        id: 8,
        title: 'Suburban Dream House',
        price: '$750,000',
        location: 'Seattle, WA',
        type: 'House',
        beds: 4,
        baths: 3,
        image: '/real-estate-website/images/dream homes.jpg'
    },
    {
        id: 9,
        title: 'Luxury Penthouse',
        price: '$3,200,000',
        location: 'Miami, FL',
        type: 'Apartment',
        beds: 4,
        baths: 4,
        image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=90&fm=auto'
    },
    {
        id: 10,
        title: 'Countryside Villa',
        price: '$1,100,000',
        location: 'Napa Valley, CA',
        type: 'Villa',
        beds: 4,
        baths: 3,
        image: '/real-estate-website/images/country.jpg'
    },
    {
        id: 11,
        title: 'Contemporary House',
        price: '$900,000',
        location: 'Portland, OR',
        type: 'House',
        beds: 3,
        baths: 2,
        image: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=90&fm=auto'
    },
    {
        id: 12,
        title: 'Executive Townhouse',
        price: '$1,450,000',
        location: 'Boston, MA',
        type: 'House',
        beds: 4,
        baths: 3,
        image: '/real-estate-website/images/executive.jpg'
    },
    {
        id: 13,
        title: 'Luxury Lakeside Mansion',
        price: '$2,200,000',
        location: 'Lake Como, Italy',
        type: 'Villa',
        beds: 5,
        baths: 5,
        image: '/real-estate-website/images/lakeside.webp'
    },
    {
        id: 14,
        title: 'Urban Modern Apartment',
        price: '$1,050,000',
        location: 'San Francisco, CA',
        type: 'Apartment',
        beds: 3,
        baths: 2,
        image: '/real-estate-website/images/urban.webp'
    },
    {
        id: 15,
        title: 'Contemporary Family Home',
        price: '$780,000',
        location: 'Denver, CO',
        type: 'House',
        beds: 4,
        baths: 3,
        image: '/real-estate-website/images/family.jpg'
    },
    {
        id: 16,
        title: 'Elegant Townhouse',
        price: '$950,000',
        location: 'London, UK',
        type: 'House',
        beds: 3,
        baths: 3,
        image: '/real-estate-website/images/elegant.jpg'
    }
];

function renderProperties(gridId, filteredProperties = window.properties) {
    const grid = document.getElementById(gridId);
    if (!grid) return;
    grid.innerHTML = '';

    filteredProperties.forEach(property => {
        const isSaved = getSavedProperties().includes(property.id);
        const card = document.createElement('div');
        card.className = 'property-card';
        card.innerHTML = `
            <div class="property-image-container">
                <img src="${property.image}" alt="${property.title}" class="property-image">
                <button class="save-btn ${isSaved ? 'saved' : ''}" onclick="toggleSave(${property.id}, this)">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
            <div class="property-info">
                <div class="property-price">${property.price}</div>
                <h3 class="property-title">${property.title}</h3>
                <div class="property-details">
                    <span><i class="fas fa-map-marker-alt"></i> ${property.location}</span>

                    <span><i class="fas fa-bath"></i> ${property.baths} baths</span>
                </div>
                <a href="property-detail.html?id=${property.id}" class="property-btn">View Details</a>
            </div>
        `;
        grid.appendChild(card);
    });
}

function getSavedProperties() {
    return JSON.parse(localStorage.getItem('savedProperties') || '[]');
}

function toggleSave(id, btn) {
    let saved = getSavedProperties();
    const index = saved.indexOf(id);
    if (index > -1) {
        saved.splice(index, 1);
        btn.classList.remove('saved');
    } else {
        saved.push(id);
        btn.classList.add('saved');
    }
    localStorage.setItem('savedProperties', JSON.stringify(saved));
}

function renderAllProperties() {
    renderProperties('allPropertiesGrid');
}

function filterProperties() {
    const location = document.getElementById('filterLocation').value.toLowerCase();
    const type = document.getElementById('filterType').value;

    let filtered = window.properties.filter(property => {
        const matchesLocation = property.location.toLowerCase().includes(location);
        const matchesType = type === 'All Types' || property.type === type;
        return matchesLocation && matchesType;
    });

    renderProperties('allPropertiesGrid', filtered);
}

function clearFilters() {
    document.getElementById('filterLocation').value = '';
    document.getElementById('filterType').value = 'All Types';

    renderAllProperties();
}

function searchProperties() {
    const location = document.getElementById('locationSearch').value.toLowerCase();
    const type = document.getElementById('propertyType').value;
    const minPrice = parseInt(document.getElementById('minPrice').value) || 0;
    const maxPrice = parseInt(document.getElementById('maxPrice').value) || Infinity;

    const filtered = window.properties.filter(property => {
        const matchesLocation = property.location.toLowerCase().includes(location);
        const matchesType = type === 'All Types' || property.type === type;
        const priceNum = parseInt(property.price.replace(/[$,]/g, ''));
        const matchesPrice = priceNum >= minPrice && priceNum <= maxPrice;
        return matchesLocation && matchesType && matchesPrice;
    });

    const params = new URLSearchParams({
        location: document.getElementById('locationSearch').value,
        type: document.getElementById('propertyType').value,
        minPrice: document.getElementById('minPrice').value,
        maxPrice: document.getElementById('maxPrice').value
    });
    window.location.href = 'search-results.html?' + params.toString();
}

function viewProperty(id) {
    window.location.href = 'property-detail.html?id=' + id;
}

// Document ready
document.addEventListener('DOMContentLoaded', function() {
    // Auth forms
    const authForms = document.querySelectorAll('.auth-form');
    authForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Form submitted! (Backend needed)');
            this.closest('.modal').style.display = 'none';
        });
    });

    // Hamburger menu
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => navMenu.classList.toggle('active'));
        document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => navMenu.classList.remove('active')));
    }

    // Smooth scroll
    document.querySelectorAll('a[href^=\"#\"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
        });
    });
});
