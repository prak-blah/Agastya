// Gallery Filtering
document.addEventListener('DOMContentLoaded', function() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');

            const filter = button.getAttribute('data-filter');

            galleryItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.style.display = 'block';
                    item.style.animation = 'fadeIn 0.5s ease-in-out';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
});

// Modal Functionality
const modal = document.getElementById('imageModal');
const closeBtn = document.querySelector('.close');

// Close modal when clicking on X
closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

// Close modal when clicking outside
window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.style.display === 'block') {
        modal.style.display = 'none';
    }
});

// Image data for modal
const imageData = {
    'soldier1': {
        title: 'Border Patrol',
        description: 'Indian soldiers on duty at the border, ensuring our nation\'s security. These brave men and women stand guard 24/7, protecting our borders from any threats.',
        date: '2024',
        location: 'Indo-Pak Border',
        category: 'Soldiers'
    },
    'soldier2': {
        title: 'Military Parade',
        description: 'Indian Armed Forces showcasing their strength and discipline during Republic Day parade. This annual event demonstrates the might and unity of our armed forces.',
        date: 'Republic Day 2024',
        location: 'New Delhi',
        category: 'Soldiers'
    },
    'soldier3': {
        title: 'Air Force Display',
        description: 'Indian Air Force aircraft in formation during Republic Day parade. The IAF demonstrates air superiority and precision flying skills.',
        date: 'Republic Day 2024',
        location: 'New Delhi',
        category: 'Soldiers'
    },
    'farmer1': {
        title: 'Harvest Time',
        description: 'Farmers harvesting wheat in the golden fields of Punjab. This is the result of months of hard work and dedication to feed the nation.',
        date: 'March 2024',
        location: 'Punjab',
        category: 'Farmers'
    },
    'farmer2': {
        title: 'Rice Cultivation',
        description: 'Farmers working in paddy fields, ensuring food security. Rice is a staple food for millions of Indians.',
        date: 'Monsoon Season 2024',
        location: 'West Bengal',
        category: 'Farmers'
    },
    'farmer3': {
        title: 'Modern Farming',
        description: 'Farmers using modern equipment to increase productivity. Technology adoption is helping farmers improve their yields.',
        date: '2024',
        location: 'Haryana',
        category: 'Farmers'
    },
    'history1': {
        title: 'Lal Bahadur Shastri',
        description: 'The Prime Minister who coined the famous slogan "Jai Jawan Jai Kisan". His leadership during the 1965 war and food crisis earned him immense respect.',
        date: '1964-1966',
        location: 'New Delhi',
        category: 'History'
    },
    'history2': {
        title: '1965 War Memorial',
        description: 'Memorial dedicated to the brave soldiers of the 1965 Indo-Pakistan War. A tribute to those who sacrificed their lives for the nation.',
        date: '1965',
        location: 'Various Locations',
        category: 'History'
    },
    'history3': {
        title: 'Green Revolution',
        description: 'The agricultural transformation that made India self-sufficient in food. This revolution changed the face of Indian agriculture.',
        date: '1960s-1970s',
        location: 'Pan India',
        category: 'History'
    },
    'mixed1': {
        title: 'Unity in Service',
        description: 'Soldiers and farmers working together for the nation\'s progress. Both sectors are essential for India\'s development.',
        date: '2024',
        location: 'India',
        category: 'Unity'
    },
    'mixed2': {
        title: 'Organic Farming',
        description: 'Farmers adopting sustainable and organic farming practices. This approach ensures healthy food and environmental protection.',
        date: '2024',
        location: 'Various States',
        category: 'Farmers'
    },
    'mixed3': {
        title: 'Disaster Relief',
        description: 'Armed forces providing humanitarian assistance during natural disasters. They are always ready to help civilians in times of need.',
        date: '2024',
        location: 'Various Locations',
        category: 'Soldiers'
    }
};

// Function to open modal
function openModal(imageId) {
    const data = imageData[imageId];
    if (data) {
        document.getElementById('modalTitle').textContent = data.title;
        document.getElementById('modalDescription').textContent = data.description;
        document.getElementById('modalDate').textContent = data.date;
        document.getElementById('modalLocation').textContent = data.location;
        document.getElementById('modalCategory').textContent = data.category;
        
        modal.style.display = 'block';
        
        // Add animation
        modal.style.animation = 'fadeIn 0.3s ease-in-out';
    }
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .gallery-item {
        animation: fadeIn 0.5s ease-in-out;
    }
    
    .modal {
        animation: fadeIn 0.3s ease-in-out;
    }
`;
document.head.appendChild(style);

// Lazy loading for gallery items
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px 50px 0px'
};

const galleryObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe gallery items
document.querySelectorAll('.gallery-item').forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(20px)';
    item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    galleryObserver.observe(item);
}); 