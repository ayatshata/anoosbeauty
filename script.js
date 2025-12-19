let cart = 0;
let wishlist = 0;

function addToCart() {
    cart++;
    document.getElementById("cartCount").innerText = cart;
}

function addToWishlist() {
    wishlist++;
    document.getElementById("wishCount").innerText = wishlist;
}

document.getElementById("leadForm").addEventListener("submit", function(e) {
    e.preventDefault();
    document.getElementById("success").innerText = "تم الإرسال بنجاح، سنتواصل معك قريبًا ✅";
    this.reset();
});

document.querySelectorAll('.nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
    });
});