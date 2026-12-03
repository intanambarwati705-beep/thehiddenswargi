/**
 * The Hidden Swargi Coffee Roastery - Main Interactive Scripts
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Scroll to Top Button Visibility
  const scrollTopBtn = document.getElementById('scroll-top-btn');

  window.addEventListener('scroll', () => {
    if (scrollTopBtn) {
      if (window.scrollY > 400) {
        scrollTopBtn.classList.remove('opacity-0', 'pointer-events-none');
        scrollTopBtn.classList.add('opacity-100');
      } else {
        scrollTopBtn.classList.add('opacity-0', 'pointer-events-none');
        scrollTopBtn.classList.remove('opacity-100');
      }
    }
  });

  // 2. Mobile Drawer Navigation
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const closeMobileMenuBtn = document.getElementById('close-mobile-menu');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  function openMobileMenu() {
    mobileDrawer.classList.remove('translate-x-full');
    document.body.classList.add('overflow-hidden');
  }

  function closeMobileMenu() {
    mobileDrawer.classList.add('translate-x-full');
    document.body.classList.remove('overflow-hidden');
  }

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', openMobileMenu);
  }

  if (closeMobileMenuBtn) {
    closeMobileMenuBtn.addEventListener('click', closeMobileMenu);
  }

  mobileNavLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  // 3. Hero Carousel Banner
  const heroSlides = document.querySelectorAll('.hero-slide');
  const heroIndicators = document.querySelectorAll('.hero-dot');
  let currentSlide = 0;
  let heroInterval = null;

  function showSlide(index) {
    heroSlides.forEach((slide, i) => {
      if (i === index) {
        slide.classList.remove('opacity-0', 'pointer-events-none');
        slide.classList.add('opacity-100', 'z-10');
      } else {
        slide.classList.remove('opacity-100', 'z-10');
        slide.classList.add('opacity-0', 'pointer-events-none');
      }
    });

    heroIndicators.forEach((dot, i) => {
      if (i === index) {
        dot.classList.add('bg-[#c9934e]', 'w-8');
        dot.classList.remove('bg-white/40', 'w-2.5');
      } else {
        dot.classList.remove('bg-[#c9934e]', 'w-8');
        dot.classList.add('bg-white/40', 'w-2.5');
      }
    });

    currentSlide = index;
  }

  function nextSlide() {
    let next = (currentSlide + 1) % heroSlides.length;
    showSlide(next);
  }

  function startHeroTimer() {
    heroInterval = setInterval(nextSlide, 6500);
  }

  function resetHeroTimer() {
    clearInterval(heroInterval);
    startHeroTimer();
  }

  heroIndicators.forEach(dot => {
    dot.addEventListener('click', (e) => {
      const idx = parseInt(e.target.dataset.slide);
      showSlide(idx);
      resetHeroTimer();
    });
  });

  if (heroSlides.length > 0) {
    showSlide(0);
    startHeroTimer();
  }

  // 4. Menu Category Filter Tabs
  const categoryTabs = document.querySelectorAll('.menu-category-btn');
  const menuItems = document.querySelectorAll('.menu-item-card');

  categoryTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Toggle active button style
      categoryTabs.forEach(t => {
        t.classList.remove('bg-[#b07d38]', 'text-white', 'shadow-md');
        t.classList.add('bg-white', 'text-[#3b2214]', 'border', 'border-[#a06e30]/20');
      });
      tab.classList.remove('bg-white', 'text-[#3b2214]', 'border', 'border-[#a06e30]/20');
      tab.classList.add('bg-[#b07d38]', 'text-white', 'shadow-md');

      const targetCategory = tab.dataset.category;

      menuItems.forEach(item => {
        const itemCategory = item.dataset.category;
        if (targetCategory === 'all' || itemCategory === targetCategory) {
          item.classList.remove('hidden');
          item.classList.add('block');
        } else {
          item.classList.remove('block');
          item.classList.add('hidden');
        }
      });
    });
  });

  // 5. Testimonials Carousel
  const track = document.getElementById('testimonial-track');
  const prevBtn = document.getElementById('prev-testimonial');
  const nextBtn = document.getElementById('next-testimonial');

  if (track && prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
      track.scrollBy({ left: -340, behavior: 'smooth' });
    });
    nextBtn.addEventListener('click', () => {
      track.scrollBy({ left: 340, behavior: 'smooth' });
    });
  }

  // 6. Interactive FAQ Accordion
  const faqButtons = document.querySelectorAll('.faq-toggle');

  faqButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.target;
      const answerElement = document.getElementById(targetId);
      const icon = btn.querySelector('.faq-icon');
      const isOpen = answerElement.classList.contains('open');

      // Close all others first
      document.querySelectorAll('.faq-answer').forEach(el => {
        el.classList.remove('open');
      });
      document.querySelectorAll('.faq-icon').forEach(ic => {
        ic.classList.remove('rotated');
      });

      // Toggle clicked
      if (!isOpen) {
        answerElement.classList.add('open');
        icon.classList.add('rotated');
      }
    });
  });

  // 7. Modals (Delivery & Full Menu)
  const deliveryModal = document.getElementById('delivery-modal');
  const openDeliveryBtns = document.querySelectorAll('.open-delivery-modal');
  const closeDeliveryBtns = document.querySelectorAll('.close-delivery-modal');

  function openDelivery() {
    if (!deliveryModal) return;
    deliveryModal.classList.remove('hidden');
    deliveryModal.classList.add('flex');
    document.body.classList.add('overflow-hidden');
  }

  function closeDelivery() {
    if (!deliveryModal) return;
    deliveryModal.classList.add('hidden');
    deliveryModal.classList.remove('flex');
    document.body.classList.remove('overflow-hidden');
  }

  openDeliveryBtns.forEach(btn => btn.addEventListener('click', (e) => {
    e.preventDefault();
    openDelivery();
  }));

  closeDeliveryBtns.forEach(btn => btn.addEventListener('click', closeDelivery));

  if (deliveryModal) {
    deliveryModal.addEventListener('click', (e) => {
      if (e.target === deliveryModal) {
        closeDelivery();
      }
    });
  }

  // Article Modal Logic
  const articleModal = document.getElementById('article-modal');
  const articleTitle = document.getElementById('article-modal-title');
  const articleContent = document.getElementById('article-modal-body');
  const closeArticleBtn = document.getElementById('close-article-modal');

  const articleData = {
    '1': {
      title: 'Coffee Shop: Tempat Nyaman untuk Bekerja dan Bersantai di Solo',
      content: `<p class="mb-4">Tren bekerja dari kedai kopi (Work from Cafe / WFC) telah berkembang pesat di Kota Solo. Namun, tidak semua coffee shop dirancang untuk mendukung fokus kerja sekaligus menawarkan suasana rileks yang tenang.</p>
      <p class="mb-4"><strong>The Hidden Swargi</strong> merespons kebutuhan ini dengan menghadirkan ruang indoor ber-AC berperedam suara, pencahayaan hangat yang tidak membuat mata lelah, serta soket listrik di hampir setiap sudut meja. Koneksi internet nirkabel berkecepatan tinggi juga dipersiapkan untuk menunjang video call maupun pekerjaan grafis berat.</p>
      <p>Bagi yang ingin rehat sejenak, area taman terbuka dengan naungan pohon rindang siap menyambut Anda dengan angin sepoi-sepoi khas pedesaan Jawa di tengah Kota Solo.</p>`
    },
    '2': {
      title: 'Seni Latte Art & Slow Bar: Menyatukan Cita Rasa dan Keindahan Visual',
      content: `<p class="mb-4">Di The Hidden Swargi, secangkir kopi lebih dari sekadar minuman berkafein; ia adalah karya seni dan proses presisi. Melalui konsep *Slow Bar*, barista kami mendedikasikan waktu untuk menyeduh kopi manual (V60, Aeropress, Kalita Wave) dengan perhitungan rasio, suhu air, dan grind size yang terkalibrasi.</p>
      <p class="mb-4">Pada cangkir-cangkir berbahan dasar susu, seperti Cappuccino dan Flat White, teknik mikro-foam susu yang lembut dipadukan dengan tuangan artistik (Latte Art) bermotif rosetta atau tulip yang memikat.</p>
      <p>Setiap tegukan menghadirkan keseimbangan rasa manis alami susu yang berpadu serasi dengan kepekatan cokelat dan nutty dari espresso biji kopi lokal Indonesia.</p>`
    },
    '3': {
      title: 'FOMO di Kota Solo: Menemukan Ruang Ketenangan di Tengah Hiruk Pikuk',
      content: `<p class="mb-4">Kehidupan perkotaan yang serba cepat seringkali memicu rasa cemas akan ketinggalan momen atau tren (Fear of Missing Out). Di tengah padatnya lalu lintas dan ritme kerja, kebutuhan akan <em>sanctuary</em> atau tempat pelarian sejenak menjadi sangat esensial.</p>
      <p class="mb-4">Berada di dalam gang Jl. Jageran Ketelan, The Hidden Swargi menawarkan paradoks yang menyegarkan: lokasinya yang sangat dekat dari pusat kota, namun seketika sunyi begitu Anda melangkah melewati pintu masuk Joglo kaca kami.</p>
      <p>Suasana ini memungkinkan Anda untuk melambat, menikmati alunan musik lo-fi/jazz lembut, berbincang mendalam dengan teman terdekat, atau sekadar menghabiskan waktu bersama buku favorit Anda.</p>`
    },
    '4': {
      title: 'Dari Biji hingga Cangkir: Memahami Roast Profile di Swargi Roastery',
      content: `<p class="mb-4">Roasting kopi adalah jembatan antara potensi rasa yang tersimpan dalam biji kopi mentah (green beans) dengan cangkir kopi yang Anda nikmati setiap hari. Di in-house micro-roastery The Hidden Swargi, setiap batch biji kopi disangrai dengan profil khusus.</p>
      <p class="mb-4">Untuk beans Slowbar manual brew (V60), kami menggunakan profil <em>Light to Medium roast</em> guna menjaga kesegaran tingkat keasaman floral, berry, dan aroma buah asli dari varietas terroir asal. Sementara untuk espresso base susu, kami menggunakan profil <em>Medium-Dark</em> untuk menghasilkan body tebal dengan notes dark chocolate, roasted almond, dan karamel alami yang tidak kalah dengan rasa susu gurih.</p>
      <p>Barista kami dengan senang hati akan menceritakan asal-usul origin beans, proses pasca-panen (anaerobic, honey, atau natural), dan menyeduhkannya tepat di depan Anda.</p>`
    },
    '5': {
      title: 'Rahasia Signature Poured Tiramisu Swargi: Pasangan Sempurna Secangkir Espresso',
      content: `<p class="mb-4">Salah satu sajian yang paling dicari pengunjung The Hidden Swargi adalah <em>Signature Poured Tiramisu</em>. Mengapa dessert ini begitu dicintai dan viral di kalangan pecinta kuliner Solo?</p>
      <p class="mb-4">Rahasia kelezatannya terletak pada ladyfinger biskuit yang dicelupkan ke dalam fresh espresso kental hasil ekstraksi blend andalan kami, dilapisi krim mascarpone lembut racikan homemade, dan disajikan dengan tuangan saus cokelat-kopi hangat saat hendak disantap.</p>
      <p>Kombinasi rasa pahit espresso yang pekat, kelembutan krim manis gurih, dan taburan bubuk kakao murni menciptakan harmoni rasa elegan yang sangat pas mendampingi cangkir Hot Americano atau Iced Latte Anda.</p>`
    },
    '6': {
      title: 'Panduan WFC Maksimal: Tips Menjaga Ergonomi dan Fokus Selama Bekerja di Coffee Shop',
      content: `<p class="mb-4">Bekerja di kedai kopi sering kali memberikan suntikan inspirasi baru berkat pergantian suasana. Agar sesi kerja Anda tetap produktif dan tidak menimbulkan lelah berlebih, perhatikan beberapa tips sederhana ini:</p>
      <ul class="list-disc pl-5 mb-4 space-y-2">
        <li><strong>Pilih Meja Berketinggian Pas:</strong> Hindari meja sofa rendah jika Anda mengetik berjam-jam. Di Swargi, kami menyediakan deretan meja komunal kayu jati dengan ketinggian ergonomis dan colokan di setiap sisi.</li>
        <li><strong>Gunakan Headphone Noise-Cancelling:</strong> Meskipun musik di Swargi dikurasi lembut, headphone membantu masuk ke deep-work mode saat Anda membutuhkan konsentrasi mutlak.</li>
        <li><strong>Aturan 50/10:</strong> Bekerjalah fokus selama 50 menit, lalu istirahat 10 menit untuk meregangkan mata dan memandang hijaunya tanaman di taman outdoor Swargi.</li>
        <li><strong>Jaga Hidrasi:</strong> Seimbangkan asupan kafein Anda dengan air putih segar yang selalu siap disediakan oleh tim kami.</li>
      </ul>
      <p>Selamat berkarya dan tuntaskan deadline Anda dengan nyaman di The Hidden Swargi!</p>`
    }
  };

  document.querySelectorAll('.open-article-modal').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const id = btn.dataset.articleId;
      if (articleData[id]) {
        articleTitle.textContent = articleData[id].title;
        articleContent.innerHTML = articleData[id].content;
        articleModal.classList.remove('hidden');
        articleModal.classList.add('flex');
        document.body.classList.add('overflow-hidden');
      }
    });
  });

  if (closeArticleBtn && articleModal) {
    closeArticleBtn.addEventListener('click', () => {
      articleModal.classList.add('hidden');
      articleModal.classList.remove('flex');
      document.body.classList.remove('overflow-hidden');
    });

    articleModal.addEventListener('click', (e) => {
      if (e.target === articleModal) {
        articleModal.classList.add('hidden');
        articleModal.classList.remove('flex');
        document.body.classList.remove('overflow-hidden');
      }
    });
  }

  // 8. Scroll to Top Action
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});
