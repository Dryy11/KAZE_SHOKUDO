// ==================== Initialize AOS Animation ====================
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

// ==================== Preloader ====================
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.classList.add('fade-out');
    }, 1000);
});

// ==================== Navbar Scroll Effect ====================
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('mainNav');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ==================== Smooth Scrolling ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ==================== Back to Top Button ====================
const backToTopButton = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTopButton.classList.add('show');
    } else {
        backToTopButton.classList.remove('show');
    }
});

backToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ==================== Form Submission ====================
const bookingForm = document.querySelector('.booking-form');
if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Show success message
        alert('Thank you for your booking request! We will contact you soon to confirm your reservation.');
        
        // Reset form
        bookingForm.reset();
    });
}

// ==================== Newsletter Form ====================
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = newsletterForm.querySelector('input[type="email"]').value;
        
        if (email) {
            alert('Thank you for subscribing to our newsletter!');
            newsletterForm.reset();
        }
    });
}

// ==================== Add to Cart Functionality ====================
document.querySelectorAll('.btn-add-cart, .btn-order').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Find the product/menu name
        const card = this.closest('.product-card, .menu-card');
        const productName = card.querySelector('h5').textContent;
        
        // Show alert
        alert(`"${productName}" has been added to your cart!`);
        
        // Optional: Add animation to button
        this.style.transform = 'scale(0.9)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 200);
    });
});

// ==================== Quick View Functionality ====================
document.querySelectorAll('.btn-quick-view').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        
        const card = this.closest('.product-card');
        const productName = card.querySelector('h5').textContent;
        
        alert(`Quick view for "${productName}" - This feature will show product details in a modal.`);
    });
});

// ==================== Active Navigation Link ====================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= (sectionTop - 100)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ==================== Navbar Close on Click (Mobile) ====================
const navbarToggler = document.querySelector('.navbar-toggler');
const navbarCollapse = document.querySelector('.navbar-collapse');

document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth < 992) {
            navbarCollapse.classList.remove('show');
        }
    });
});

// ==================== Animation on Scroll ====================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

// Observe all cards
document.querySelectorAll('.menu-card, .product-card, .info-card').forEach(card => {
    observer.observe(card);
});

// ==================== Counter Animation for Stats ====================
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// ==================== Image Lazy Loading ====================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img').forEach(img => {
        imageObserver.observe(img);
    });
}

// ==================== Form Validation ====================
const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
};

const validatePhone = (phone) => {
    const re = /^[0-9+\-\s()]{10,}$/;
    return re.test(phone);
};

// Add real-time validation to booking form
if (bookingForm) {
    const emailInput = bookingForm.querySelector('input[type="email"]');
    const phoneInput = bookingForm.querySelector('input[type="tel"]');
    
    emailInput?.addEventListener('blur', function() {
        if (!validateEmail(this.value)) {
            this.style.borderColor = '#e74c3c';
        } else {
            this.style.borderColor = 'rgba(212, 175, 55, 0.2)';
        }
    });
    
    phoneInput?.addEventListener('blur', function() {
        if (!validatePhone(this.value)) {
            this.style.borderColor = '#e74c3c';
        } else {
            this.style.borderColor = 'rgba(212, 175, 55, 0.2)';
        }
    });
}

// ==================== Shopping Cart Counter (Optional) ====================
let cartCount = 0;
const updateCartCount = () => {
    const cartIcon = document.querySelector('.nav-link[href="#cart"]');
    if (cartIcon && cartCount > 0) {
        cartIcon.innerHTML = `<i class="fas fa-shopping-cart"></i> <span class="badge bg-danger">${cartCount}</span>`;
    }
};

// Update cart count when items are added
document.querySelectorAll('.btn-add-cart, .btn-order').forEach(button => {
    button.addEventListener('click', function() {
        cartCount++;
        updateCartCount();
    });
});

// ==================== Parallax Effect ====================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.hero-section');
    
    if (parallax) {
        parallax.style.backgroundPositionY = scrolled * 0.5 + 'px';
    }
});

// ==================== Console Message ====================
console.log('%c🍽️ Gourmet Delight', 'color: #d4af37; font-size: 24px; font-weight: bold;');
console.log('%cWelcome to our restaurant website!', 'color: #ffffff; font-size: 14px;');
console.log('%cBuilt with ❤️ and passion for great food', 'color: #b8b8b8; font-size: 12px;');

// ==================== AI Chat Pelanggan ====================
function getNowTime() {
    const d = new Date();
    return d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
}

function appendMessage(text, type) {
    const chatMessages = document.getElementById('chatMessages');
    const wrapper = document.createElement('div');
    wrapper.className = `message ${type}`;
    wrapper.innerHTML = `
        <div class="message-bubble">${text}</div>
        <div class="message-time">${getNowTime()}</div>
    `;
    chatMessages.appendChild(wrapper);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTyping() {
    document.getElementById('typingIndicator').style.display = 'flex';
}

function hideTyping() {
    document.getElementById('typingIndicator').style.display = 'none';
}

async function kirimPesan() {
    const input = document.getElementById('inputPesan');
    const sendBtn = document.getElementById('sendBtn');
    const pesan = input.value.trim();
    if (!pesan) return;

    // Sembunyikan suggestions setelah pertama kirim
    const suggestions = document.getElementById('chatSuggestions');
    if (suggestions) suggestions.style.display = 'none';

    appendMessage(pesan, 'sent');
    input.value = '';
    input.disabled = true;
    sendBtn.disabled = true;

    showTyping();

    try {
        const response = await fetch('https://api.anthropic.com/v1/messages', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: 'claude-sonnet-4-20250514',
                max_tokens: 1000,
                system: `Kamu adalah asisten layanan pelanggan restoran **Kaze Shokudo**, sebuah fine dining premium yang menyajikan menu spesial dan menu nusantara.

Informasi restoran:
- Nama: Kaze Shokudo
- Konsep: Premium Fine Dining dengan sentuhan Jepang dan Nusantara
- Berdiri sejak: 2013
- Jam buka: Senin–Minggu, 10.00–22.00 WIB
- Reservasi: Bisa lewat website section Booking atau telepon
- Lokasi: (tanyakan ke admin untuk alamat lengkap)

Menu spesial:
• Pasta Carbonara – Rp 75.000
• Ayam Bakar Kecombrang – Rp 65.000
• Salmon Teriyaki – Rp 95.000

Menu harian:
• Nasi Putih – Rp 5.000
• Rendang Daging – Rp 30.000
• Aneka Gorengan – Rp 15.000
• Tumis Kangkung – Rp 10.000
• Rendang Ayam – Rp 15.000

Tugas kamu:
- Jawab pertanyaan pelanggan dengan ramah, hangat, dan profesional
- Bantu informasi menu, harga, reservasi, jam buka, lokasi
- Jika ada keluhan, tanggapi dengan empati dan tawarkan solusi
- Gunakan Bahasa Indonesia yang sopan dan natural
- Jawab singkat dan padat (maksimal 3-4 kalimat), gunakan emoji secukupnya
- Jika tidak tahu jawabannya, minta pelanggan hubungi admin langsung`,
                messages: [{ role: 'user', content: pesan }]
            })
        });

        const data = await response.json();
        hideTyping();

        const replyText = data?.content?.[0]?.text || 'Maaf, ada gangguan teknis. Silakan coba lagi atau hubungi kami langsung. 🙏';
        appendMessage(replyText, 'received');

    } catch (err) {
        hideTyping();
        appendMessage('Maaf, koneksi bermasalah. Silakan coba beberapa saat lagi. 🙏', 'received');
    }

    input.disabled = false;
    sendBtn.disabled = false;
    input.focus();
}

function useSuggestion(btn) {
    const input = document.getElementById('inputPesan');
    // Ambil teks tanpa emoji di depan
    input.value = btn.textContent.replace(/^[^\s]+\s/, '').trim();
    input.focus();
    kirimPesan();
}