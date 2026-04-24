document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('register-modal');
    const ctaBtn = document.getElementById('cta-btn');
    const navBtn = document.querySelector('.btn-nav');
    const closeBtn = document.querySelector('.close-btn');
    const form = document.getElementById('register-form');

    // Fungsi untuk membuka modal
    const openModal = (e) => {
        e.preventDefault();
        modal.style.display = 'block';
    };

    // Pasang event listener ke tombol-tombol
    ctaBtn.addEventListener('click', openModal);
    navBtn.addEventListener('click', openModal);

    // Fungsi untuk menutup modal via tombol silang (X)
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    // Fungsi untuk menutup modal jika user klik di luar area form
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    // Menangani form saat di-submit
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Mencegah reload halaman
        
        // Memunculkan pesan sukses
        alert('Terima kasih! Pendaftaran Anda telah kami terima. Laoshi (Guru) kami akan segera menghubungi Anda via WhatsApp.');
        
        // Tutup modal dan reset isi form
        modal.style.display = 'none';
        form.reset();
    });

    // --- Animasi Sederhana Saat Scroll (Fade In Cards) ---
    const cards = document.querySelectorAll('.feature-card');
    
    // Setel gaya awal untuk animasi
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    });

    const animateOnScroll = () => {
        cards.forEach(card => {
            const cardTop = card.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            // Jika elemen sudah masuk ke dalam viewport layar
            if (cardTop < windowHeight - 50) {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }
        });
    };

    // Jalankan saat di scroll
    window.addEventListener('scroll', animateOnScroll);
    // Jalankan sekali saat halaman pertama kali dimuat
    animateOnScroll();
});
