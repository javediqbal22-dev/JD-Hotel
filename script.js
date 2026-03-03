const translations = {
    en: {
        nav_home: "Home",
        nav_rooms: "Rooms",
        nav_about: "About",
        nav_contact: "Contact",
        btn_login: "Login",
        hero_title: "Welcome to JD Hotel",
        hero_subtitle: "Experience luxury like never before in the heart of the city.",
        btn_book_now: "Book Your Stay Now",
        rooms_title: "Our Room Packages",
        rooms_subtitle: "Handpicked rooms for your comfort",
        per_night: "/ night",
        btn_book_room: "Book Room",
        login_title: "Login to Account",
        label_mobile: "Mobile Number",
        label_cnic: "CNIC Number",
        btn_login_submit: "Login",
        no_account: "Don't have an account?",
        link_register: "Register",
        have_account: "Already have an account?",
        register_title: "Create Account",
        label_name: "Full Name",
        btn_register_submit: "Register",
        about_title: "Luxury Redefined",
        about_text: "JD Hotel offers an unparalleled experience of comfort and sophistication. From our world-class dining to our serene spa, every detail is designed for your pleasure.",
        btn_learn_more: "Learn More",
        footer_copy: "&copy; 2026 JD Hotel. All rights reserved.",
        economy_title: "Economy Room",
        economy_desc: "Perfect for budget travelers with essential amenities.",
        deluxe_title: "Deluxe Suite",
        deluxe_desc: "Premium experience with king size bed and city view.",
        executive_title: "Executive Room",
        executive_desc: "Luxury redefined with private balcony and spa access."
    },
    ur: {
        nav_home: "ہوم",
        nav_rooms: "کمرے",
        nav_about: "ہمارے بارے میں",
        nav_contact: "رابطہ کریں",
        btn_login: "لاگ ان",
        hero_title: "جے ڈی ہوٹل میں خوش آمدید",
        hero_subtitle: "شہر کے مرکز میں عیش و عشرت کا ایسا تجربہ جو پہلے کبھی نہ ہوا ہو۔",
        btn_book_now: "ابھی بک کریں",
        rooms_title: "ہمارے کمروں کے پیکجز",
        rooms_subtitle: "آپ کے آرام کے لئے منتخب کردہ کمرے",
        per_night: "/ ہر رات",
        btn_book_room: "کمرہ بک کریں",
        login_title: "اکاؤنٹ میں لاگ ان کریں",
        label_mobile: "موبائل نمبر",
        label_cnic: "شناختی کارڈ نمبر",
        btn_login_submit: "لاگ ان",
        no_account: "اکاؤنٹ نہیں ہے؟",
        link_register: "رجسٹر کریں",
        have_account: "پہلے سے اکاؤنٹ ہے؟",
        register_title: "اکاؤنٹ بنائیں",
        label_name: "پورا نام",
        btn_register_submit: "رجسٹر کریں",
        about_title: "عیش و عشرت کی نئی تعریف",
        about_text: "جے ڈی ہوٹل سکون اور نفاست کا ایک لاجواب تجربہ پیش کرتا ہے۔ ہمارے عالمی معیار کے کھانے سے لے کر پرسکون سپا تک، ہر تفصیل آپ کی خوشی کے لیے ڈیزائن کی گئی ہے۔",
        btn_learn_more: "مزید جانیں",
        footer_copy: "&copy; 2026 جے ڈی ہوٹل۔ جملہ حقوق محفوظ ہیں۔",
        economy_title: "اکانومی روم",
        economy_desc: "بجٹ کے مسافروں کے لئے ضروری سہولیات کے ساتھ بہترین۔",
        deluxe_title: "ڈیلکس سوئٹ",
        deluxe_desc: "کنگ سائز بیڈ اور شہر کے نظارے کے ساتھ پریمیم تجربہ۔",
        executive_title: "ایگزیکٹو روم",
        executive_desc: "نجی بالکونی اور سپا تک رسائی کے ساتھ عیش و عشرت کی نئی تعریف۔"
    }
};

const roomData = [
    {
        id: 1,
        image: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&q=80&w=2070",
        titleKey: "economy_title",
        descKey: "economy_desc",
        price: "5,000"
    },
    {
        id: 2,
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=1974",
        titleKey: "deluxe_title",
        descKey: "deluxe_desc",
        price: "12,000"
    },
    {
        id: 3,
        image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&q=80&w=2070",
        titleKey: "executive_title",
        descKey: "executive_desc",
        price: "25,000"
    }
];

// State Management
let currentLang = 'en';
let currentTheme = 'light';

// DOM Elements
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const langToggle = document.getElementById('lang-toggle');
const langText = document.getElementById('lang-text');
const loginOpen = document.getElementById('login-open');
const loginModal = document.getElementById('login-modal');
const modalClose = document.getElementById('modal-close');
const registerOpen = document.getElementById('register-open');
const registerModal = document.getElementById('register-modal');
const regModalClose = document.getElementById('reg-modal-close');
const loginLink = document.getElementById('login-link');
const roomsContainer = document.getElementById('rooms-container');

// Functions
function updateContent() {
    document.querySelectorAll('[data-t]').forEach(el => {
        const key = el.getAttribute('data-t');
        if (translations[currentLang][key]) {
            el.textContent = translations[currentLang][key];
        }
    });

    // Update body properties
    document.documentElement.lang = currentLang;
    document.body.setAttribute('lang', currentLang);

    // Rerender rooms to update their text
    renderRooms();
}

function renderRooms() {
    roomsContainer.innerHTML = '';
    roomData.forEach((room, index) => {
        const card = document.createElement('div');
        card.className = 'room-card';
        card.setAttribute('data-aos', 'fade-up');
        card.setAttribute('data-aos-delay', (index * 100).toString());

        card.innerHTML = `
            <div class="room-img" style="background-image: url('${room.image}')"></div>
            <div class="room-info">
                <div class="room-price">PKR ${room.price} ${translations[currentLang].per_night}</div>
                <h3>${translations[currentLang][room.titleKey]}</h3>
                <p style="margin-bottom: 1.5rem;">${translations[currentLang][room.descKey]}</p>
                <button class="btn-primary" style="width: 100%;">${translations[currentLang].btn_book_room}</button>
            </div>
        `;
        roomsContainer.appendChild(card);
    });
}

// Event Listeners
themeToggle.addEventListener('click', () => {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.body.setAttribute('data-theme', currentTheme);
    themeIcon.setAttribute('data-lucide', currentTheme === 'light' ? 'sun' : 'moon');
    lucide.createIcons();
});

langToggle.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'ur' : 'en';
    langText.textContent = currentLang === 'en' ? 'UR' : 'EN';
    updateContent();
});

loginOpen.addEventListener('click', () => {
    loginModal.classList.add('active');
    registerModal.classList.remove('active');
});

modalClose.addEventListener('click', () => {
    loginModal.classList.remove('active');
});

registerOpen.addEventListener('click', (e) => {
    e.preventDefault();
    loginModal.classList.remove('active');
    registerModal.classList.add('active');
});

regModalClose.addEventListener('click', () => {
    registerModal.classList.remove('active');
});

loginLink.addEventListener('click', (e) => {
    e.preventDefault();
    registerModal.classList.remove('active');
    loginModal.classList.add('active');
});

window.addEventListener('click', (e) => {
    if (e.target === loginModal) loginModal.classList.remove('active');
    if (e.target === registerModal) registerModal.classList.remove('active');
});

// Initial Init
renderRooms();
updateContent();
