document.addEventListener('DOMContentLoaded', function() {
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    const body = document.body;
    if (localStorage.getItem('darkMode') === 'enabled') {
        body.classList.add('dark-mode');
        if (darkModeToggle) darkModeToggle.textContent = '☀️'; 
    }
    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', () => {
            body.classList.toggle('dark-mode');
            localStorage.setItem('darkMode', body.classList.contains('dark-mode') ? 'enabled' : null);
            darkModeToggle.textContent = body.classList.contains('dark-mode') ? '☀️' : '🌙';
        });
    }

    let cart = JSON.parse(localStorage.getItem('coffeeCart')) || []; 
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartTotalPrice = document.getElementById('cart-total-price');
    const cartCountElement = document.getElementById('cart-count');
    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
    const checkoutBtn = document.getElementById('checkout-btn');
    const cartBtn = document.getElementById('cart-btn');
    const closeCartBtn = document.getElementById('close-cart-btn');
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartOverlay = document.getElementById('cart-overlay');

    function updateCartUI() {
        if (cartItemsContainer) {
            cartItemsContainer.innerHTML = '';
            let total = 0;   
            if (cart.length === 0) {
                cartItemsContainer.innerHTML = '<p style="text-align:center; margin-top:20px; color:#777;">Sepetiniz henüz boş.</p>';
            } else {
                cart.forEach((item, index) => {
                    total += item.price;
                    cartItemsContainer.innerHTML += `
                        <div class="cart-item">
                            <div><h4>${item.name}</h4><span style="color: #555;">${item.price} ₺</span></div>
                            <button class="remove-btn" data-index="${index}">Sil</button>
                        </div>`;
                });
            }
            if (cartTotalPrice) cartTotalPrice.textContent = total;
        }
        if (cartCountElement) {
            cartCountElement.textContent = cart.length;
        }
        localStorage.setItem('coffeeCart', JSON.stringify(cart));
        document.querySelectorAll('.remove-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                cart.splice(this.getAttribute('data-index'), 1); 
                updateCartUI(); 
                updateCheckoutUI(); 
            });
        });
    }
    if (cartBtn && cartSidebar && cartOverlay && closeCartBtn) {
        cartBtn.addEventListener('click', (e) => {
            e.preventDefault();
            cartSidebar.classList.add('open');
            cartOverlay.classList.add('show');
        });
        closeCartBtn.addEventListener('click', () => {
            cartSidebar.classList.remove('open');
            cartOverlay.classList.remove('show');
        });
        cartOverlay.addEventListener('click', () => {
            cartSidebar.classList.remove('open');
            cartOverlay.classList.remove('show');
        });
    }
    updateCartUI();
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            cart.push({ name: this.getAttribute('data-name'), price: parseInt(this.getAttribute('data-price')) });
            updateCartUI();
            const originalText = this.textContent;
            this.textContent = 'Eklendi! ✔️';
            setTimeout(() => { this.textContent = originalText; }, 1500);
        });
    });
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length > 0) {
                window.location.href = 'odeme.html';
            } else {
                alert("Sepetiniz boş.");
            }
        });
    }
    const mekanlar = [
        { il: 'istanbul', isim: 'Sarayburnu Aile Çay Bahçesi', aciklama: 'Tarihi yarımada manzaralı.', gorsel: 'kahveler/sarayburnu.jpeg' },
        { il: 'antalya', isim: 'Kaş Sahil Kahvecisi', aciklama: 'Denize sıfır, buz gibi Iced Latte.', gorsel: 'kahveler/kas.jpeg' },
        { il: 'izmir', isim: 'Alsancak Kordon Kahvecisi', aciklama: 'Kordon boyunda Cold Brew.', gorsel: 'kahveler/alsancak.jpeg' },
        { il: 'ankara', isim: 'Tunalı Hilmi Coffee', aciklama: 'Ankara sokaklarında Mocha.', gorsel: 'kahveler/tunali.jpeg' }
    ];
    const findBtn = document.getElementById('find-places-btn');
    if (findBtn) {
        findBtn.addEventListener('click', () => {
            const secilenIl = document.getElementById('city-select').value;
            const container = document.getElementById('places-container');
            container.innerHTML = '';
            if (secilenIl === 'seciniz') {
                return;}
            const filtre = mekanlar.filter(m => m.il === secilenIl);
            if (filtre.length > 0) {
                filtre.forEach(m => {
                    container.innerHTML += `
                        <article class="coffee-card">
                            <img src="${m.gorsel}" alt="${m.isim}">
                            <h3>${m.isim}</h3>
                            <p>${m.aciklama}</p>
                        </article>
                    `;
                });
            } else {
                container.innerHTML = '<p style="text-align:center; width: 100%;">Bu şehirde kayıtlı mekan bulunamadı.</p>';
            }
        });
    }
    const form = document.querySelector('.contact-section form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert("Mesajınız bize ulaştı!");
            form.reset();
        });
    }
    document.querySelectorAll('.assistant-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const taste = this.getAttribute('data-taste');
            const oneriler = {
                sert: "Sade Espresso veya Ristretto senin için ideal.",
                eksi: "V60 veya Chemex ile Filtre Kahve denemelisin.",
                sutlu: "Flat White veya Cortado harika bir seçim.",
                soguk: "Nitro Cold Brew veya Iced Americano ile ferahla.",
                tatli: "Spanish Latte veya Mocha tam sana göre."
            };
            document.getElementById('assistant-suggestion-text').innerHTML = `<strong>Önerim:</strong> ${oneriler[taste]}`;
            document.getElementById('assistant-result-box').style.display = 'block';
        });
    });
    const starRating = document.getElementById('star-rating');
    if (starRating) {
        const stars = starRating.querySelectorAll('span');
        stars.forEach(star => {
            star.addEventListener('click', function() {
                stars.forEach(s => s.classList.remove('active'));
                this.classList.add('active');
            });
        });
    }
    const reviewBtn = document.getElementById('submit-review-btn');
    if (reviewBtn) {
        reviewBtn.addEventListener('click', () => {
            const nameInput = document.getElementById('review-name');
            const textInput = document.getElementById('review-text');
            if (nameInput.value && textInput.value) {
                alert("Yorumunuz başarıyla gönderildi!");
                nameInput.value = '';
                textInput.value = '';
                if (starRating) {
                    starRating.querySelectorAll('span').forEach(s => s.classList.remove('active'));
                }
            } else {
                alert("Lütfen adınızı ve yorumunuzu giriniz.");
            }
        });
    }
    const paymentForm = document.getElementById('payment-form');
    if (paymentForm) {
        paymentForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert("Ödeme başarılı! Siparişiniz alındı.");
            cart = [];
            localStorage.setItem('coffeeCart', JSON.stringify(cart));
            window.location.href = 'index.html';
        });
    }
    function updateCheckoutUI() {
        const checkoutItemsContainer = document.getElementById('checkout-items');
        const checkoutTotalElement = document.getElementById('checkout-total');
        if (checkoutItemsContainer && checkoutTotalElement) {
            checkoutItemsContainer.innerHTML = '';
            let checkoutTotal = 0;
            
            if (cart.length === 0) {
                checkoutItemsContainer.innerHTML = '<p style="color:#777;">Sepetinizde ürün bulunmamaktadır.</p>';
                checkoutTotalElement.textContent = 0;
            } else {
                cart.forEach(item => {
                    checkoutTotal += item.price;
                    checkoutItemsContainer.innerHTML += `
                        <div style="display: flex; justify-content: space-between; margin-bottom: 10px; border-bottom: 1px solid #eee; padding-bottom: 5px;">
                            <span>${item.name}</span>
                            <span style="font-weight: bold;">${item.price} ₺</span>
                        </div>
                    `;
                });
                checkoutTotalElement.textContent = checkoutTotal;
            }
        }
    }
    updateCheckoutUI();
});