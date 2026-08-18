// Cart functionality
let cart = [];
let cartCount = 0;
const cartCountElement = document.querySelector('.cart-count');
const cartModal = document.getElementById('cartModal');
const cartItemsContainer = document.getElementById('cartItems');
const cartTotalElement = document.getElementById('cartTotal');
const cartButton = document.getElementById('cartButton');
const closeCartButton = document.getElementById('closeCart');
const checkoutButton = document.getElementById('checkoutBtn');

// Open cart modal
cartButton.addEventListener('click', () => {
    cartModal.classList.add('active');
    updateCartDisplay();
});

// Close cart modal
closeCartButton.addEventListener('click', () => {
    cartModal.classList.remove('active');
});

// Close modal when clicking outside
cartModal.addEventListener('click', (e) => {
    if (e.target === cartModal) {
        cartModal.classList.remove('active');
    }
});

// Add to cart functionality (only for buttons without about-btn class)
document.querySelectorAll('.add-to-cart:not(.about-btn)').forEach(button => {
    button.addEventListener('click', function() {
        const card = this.closest('.game-card');
        const title = card.querySelector('.game-title').textContent;
        const price = parseInt(card.dataset.price);
        const priceText = card.querySelector('.game-price').textContent;

        // Check if item already in cart
        const existingItem = cart.find(item => item.title === title);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                title: title,
                price: price,
                priceText: priceText,
                quantity: 1
            });
        }

        cartCount++;
        cartCountElement.textContent = `Корзина · ${cartCount}`;

        // Add animation to cart
        cartCountElement.style.transform = 'scale(1.2)';
        setTimeout(() => {
            cartCountElement.style.transform = 'scale(1)';
        }, 200);

        // Button feedback
        this.textContent = 'Добавлено!';
        this.style.background = 'var(--accent)';
        setTimeout(() => {
            this.textContent = 'В корзину';
            this.style.background = '';
        }, 1000);
    });
});

// Game modal functionality
let slideshowIntervals = {};

function openGameModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent scrolling

        // Start slideshow
        const slides = modal.querySelectorAll('.slideshow-slide');
        if (slides.length > 0) {
            let currentSlide = 0;
            slides.forEach((slide, index) => {
                slide.classList.remove('active');
                if (index === 0) slide.classList.add('active');
            });

            slideshowIntervals[modalId] = setInterval(() => {
                slides[currentSlide].classList.remove('active');
                currentSlide = (currentSlide + 1) % slides.length;
                slides[currentSlide].classList.add('active');
            }, 3000); // Change slide every 3 seconds
        }
    }
}

function closeGameModal() {
    const activeModals = document.querySelectorAll('.game-modal.active');
    activeModals.forEach(modal => {
        const modalId = modal.id;

        // Stop slideshow
        if (slideshowIntervals[modalId]) {
            clearInterval(slideshowIntervals[modalId]);
            delete slideshowIntervals[modalId];
        }

        modal.classList.remove('active');
    });
    document.body.style.overflow = ''; // Restore scrolling
}

// Add click handlers to "О игре" buttons
document.querySelectorAll('.about-btn').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        const modalId = this.dataset.modalId;
        if (modalId) {
            openGameModal(modalId);
        }
    });
});

// Close modal when clicking outside
document.querySelectorAll('.game-modal').forEach(modal => {
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeGameModal();
        }
    });
});

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeGameModal();
    }
});

// Update cart display
function updateCartDisplay() {
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">Корзина пуста</p>';
        cartTotalElement.textContent = '0 ₽';
        return;
    }
    
    cartItemsContainer.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <div class="cart-item-info">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-price">${item.priceText} × ${item.quantity}</div>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${index})">✕</button>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalElement.textContent = `${total.toLocaleString('ru-RU')} ₽`;
}

// Remove from cart
window.removeFromCart = function(index) {
    cart[index].quantity--;
    cartCount -= cart[index].quantity;
    
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    
    cartCountElement.textContent = `Корзина · ${cartCount}`;
    updateCartDisplay();
};

// Checkout button
checkoutButton.addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Корзина пуста!');
        return;
    }
    alert('Заказ оформлен! Спасибо за покупку.');
    cart = [];
    cartCount = 0;
    cartCountElement.textContent = 'Корзина · 0';
    updateCartDisplay();
    cartModal.classList.remove('active');
});

// Filter tabs functionality
const filterTabs = document.querySelectorAll('.filter-tab');
filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        filterTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        const filter = tab.dataset.filter;
        const gameCards = document.querySelectorAll('.game-card');
        
        gameCards.forEach(card => {
            if (filter === 'all') {
                card.style.display = 'block';
            } else {
                const platform = card.dataset.platform;
                if (platform === filter) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            }
        });
    });
});

// Category tabs functionality
const categoryTabs = document.querySelectorAll('.category-tab');
categoryTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        categoryTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        const category = tab.dataset.category;
        const gameCards = document.querySelectorAll('.game-card');
        
        gameCards.forEach(card => {
            if (category === 'all') {
                card.style.display = 'block';
            } else {
                const cardCategory = card.dataset.category;
                if (cardCategory === category) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            }
        });
    });
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Header scroll effect
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.background = 'rgba(10, 10, 10, 0.95)';
    } else {
        header.style.background = 'rgba(10, 10, 10, 0.9)';
    }
});

// Game card hover effect with image zoom
document.querySelectorAll('.game-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        const img = this.querySelector('.game-image img');
        if (img) {
            img.style.transform = 'scale(1.05)';
        }
    });
    
    card.addEventListener('mouseleave', function() {
        const img = this.querySelector('.game-image img');
        if (img) {
            img.style.transform = 'scale(1)';
        }
    });
});

// Animation on scroll for game cards
const observerOptions = {
    threshold: 0.05,
    rootMargin: '0px 0px -10px 0px'
};

const cardObserver = new IntersectionObserver((entries) => {
    // Выбираем только те карточки, до которых доскроллили прямо сейчас
    const visibleEntries = entries.filter(entry => entry.isIntersecting);

    // Каждой карточке в этой видимой пачке выдаем свою индивидуальную задержку по очереди
    visibleEntries.forEach((entry, index) => {
        const card = entry.target;

        // Задаем задержку в зависимости от ее номера в очереди появления
        card.style.animationDelay = `${index * 0.08}s`;

        // Включаем анимацию
        card.classList.add('visible');

        // Отписываемся от слежки
        cardObserver.unobserve(card);
    });
}, observerOptions);

// Запускаем слежку за всеми карточками
document.querySelectorAll('.game-card').forEach(card => {
    cardObserver.observe(card);
});