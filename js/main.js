document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobil Menü Açma / Kapama
  const menuToggle = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // 2. Karanlık Mod (localStorage ile Kalıcı Tercih)
  const themeToggle = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('theme');

  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    if (themeToggle) themeToggle.textContent = '☀️';
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isDark = document.body.classList.toggle('dark-mode');
      themeToggle.textContent = isDark ? '☀️' : '🌙';
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
  }

  // 3. Detay Penceresi (Modal) Oluşturma
  const modalOverlay = document.createElement('div');
  modalOverlay.className = 'modal-overlay';
  modalOverlay.id = 'detail-modal';

  const modalBox = document.createElement('div');
  modalBox.className = 'modal-box';

  const closeBtn = document.createElement('button');
  closeBtn.className = 'modal-close';
  closeBtn.textContent = '✕';
  closeBtn.setAttribute('aria-label', 'Kapat');

  const modalImg = document.createElement('img');
  modalImg.className = 'modal-img';

  const modalContent = document.createElement('div');
  modalContent.className = 'modal-content';

  const modalTitle = document.createElement('h2');
  modalTitle.className = 'modal-title';

  const modalAddress = document.createElement('div');
  modalAddress.className = 'modal-address';

  const modalMapBtn = document.createElement('a');
  modalMapBtn.className = 'modal-map-btn';
  modalMapBtn.target = '_blank';
  modalMapBtn.rel = 'noopener noreferrer';
  modalMapBtn.textContent = '🗺️ Haritada Gör / Yol Tarifi Al';

  const modalInfoGrid = document.createElement('div');
  modalInfoGrid.className = 'modal-info-grid';

  const modalHoursItem = document.createElement('div');
  modalHoursItem.className = 'modal-info-item';
  const modalHoursLabel = document.createElement('strong');
  modalHoursLabel.textContent = '🕒 Ziyaret Saatleri';
  const modalHoursVal = document.createElement('span');
  modalHoursItem.appendChild(modalHoursLabel);
  modalHoursItem.appendChild(modalHoursVal);

  const modalFeeItem = document.createElement('div');
  modalFeeItem.className = 'modal-info-item';
  const modalFeeLabel = document.createElement('strong');
  modalFeeLabel.textContent = '🎟️ Giriş Ücreti';
  const modalFeeVal = document.createElement('span');
  modalFeeItem.appendChild(modalFeeLabel);
  modalFeeItem.appendChild(modalFeeVal);

  modalInfoGrid.appendChild(modalHoursItem);
  modalInfoGrid.appendChild(modalFeeItem);

  const modalDesc = document.createElement('p');
  modalDesc.className = 'modal-desc';

  const modalActTitle = document.createElement('h3');
  modalActTitle.className = 'modal-activities-title';
  modalActTitle.textContent = 'Neler Yapabilirsiniz?';

  const modalActList = document.createElement('ul');
  modalActList.className = 'modal-activities';

  modalContent.appendChild(modalTitle);
  modalContent.appendChild(modalAddress);
  modalContent.appendChild(modalMapBtn);
  modalContent.appendChild(modalInfoGrid);
  modalContent.appendChild(modalDesc);
  modalContent.appendChild(modalActTitle);
  modalContent.appendChild(modalActList);

  modalBox.appendChild(closeBtn);
  modalBox.appendChild(modalImg);
  modalBox.appendChild(modalContent);
  modalOverlay.appendChild(modalBox);
  document.body.appendChild(modalOverlay);

  function openModal(item) {
    modalImg.src = item.resim;
    modalImg.alt = item.baslik;
    modalTitle.textContent = item.baslik;
    modalDesc.textContent = item.detay || item.ozet;

    const isYemek = (item.kategori && item.kategori.toLowerCase().includes('yemek')) || window.location.pathname.includes('yemek');

    if (isYemek) {
      modalAddress.style.display = 'none';
      modalMapBtn.style.display = 'none';
      modalInfoGrid.style.display = 'none';
      modalActTitle.style.display = 'none';
      modalActList.style.display = 'none';
    } else {
      modalAddress.style.display = 'flex';
      modalAddress.textContent = `📍 ${item.adres || item.konum}`;

      const mapQuery = encodeURIComponent(`${item.baslik}, ${item.adres || item.konum}`);
      modalMapBtn.style.display = 'inline-flex';
      modalMapBtn.href = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

      if (item.saatler || item.ucret) {
        modalInfoGrid.style.display = 'grid';
        modalHoursVal.textContent = item.saatler || 'Belirtilmemiş';
        modalFeeVal.textContent = item.ucret || 'Belirtilmemiş';
      } else {
        modalInfoGrid.style.display = 'none';
      }

      modalActTitle.textContent = 'Neler Yapabilirsiniz?';
      const listItems = item.aktiviteler;
      modalActList.textContent = '';

      if (listItems && listItems.length > 0) {
        modalActTitle.style.display = 'block';
        modalActList.style.display = 'flex';
        listItems.forEach((act) => {
          const li = document.createElement('li');
          li.textContent = act;
          modalActList.appendChild(li);
        });
      } else {
        modalActTitle.style.display = 'none';
        modalActList.style.display = 'none';
      }
    }

    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  closeBtn.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
      closeModal();
    }
  });

  // 4. Dinamik Veri Yükleme (fetch + async/await + createElement)
  const itemsContainer = document.getElementById('items-container');
  const statusMsg = document.getElementById('status-msg');
  const searchInput = document.getElementById('search-input');

  let categoryItems = [];

  async function loadCategoryData(category) {
    if (!statusMsg || !itemsContainer) return;

    statusMsg.textContent = 'Yükleniyor...';
    statusMsg.className = 'status-msg';

    try {
      const response = await fetch('data.json');
      if (!response.ok) {
        throw new Error('Veri dosyası okunamadı.');
      }
      const allData = await response.json();
      categoryItems = allData.filter((item) => item.kategori === category);

      statusMsg.textContent = '';
      renderItems(categoryItems);
    } catch (error) {
      statusMsg.textContent = 'Veriler yüklenirken bir hata oluştu. Lütfen Live Server üzerinden açtığınızdan emin olun.';
      statusMsg.className = 'status-msg error';
    }
  }

  // Türkçe harflere uygun, büyük/küçük harf duyarsız arama metni (İ/I/ı/i eşit sayılır)
  function normalizeText(text) {
    return text.toLocaleLowerCase('tr').replace(/ı/g, 'i');
  }

  function renderItems(list) {
    itemsContainer.textContent = '';

    if (list.length === 0) {
      const emptyMsg = document.createElement('p');
      emptyMsg.textContent = 'Aramanızla eşleşen kayıt bulunamadı.';
      itemsContainer.appendChild(emptyMsg);
      return;
    }

    list.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'card';
      card.addEventListener('click', () => openModal(item));

      const img = document.createElement('img');
      img.src = item.resim;
      img.alt = item.baslik;
      img.className = 'card-img';

      const body = document.createElement('div');
      body.className = 'card-body';

      const meta = document.createElement('span');
      meta.className = 'card-meta';
      meta.textContent = item.konum;

      const title = document.createElement('h3');
      title.textContent = item.baslik;

      const desc = document.createElement('p');
      desc.textContent = item.ozet;

      body.appendChild(meta);
      body.appendChild(title);
      body.appendChild(desc);

      card.appendChild(img);
      card.appendChild(body);
      itemsContainer.appendChild(card);
    });
  }

  if (itemsContainer) {
    const category = itemsContainer.getAttribute('data-category');
    loadCategoryData(category);

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        const query = normalizeText(e.target.value.trim());
        const filtered = categoryItems.filter((item) =>
          normalizeText(item.baslik).includes(query) ||
          normalizeText(item.ozet).includes(query)
        );
        renderItems(filtered);
      });
    }
  }

  // 5. İletişim Formu Doğrulama (preventDefault + textContent)
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('name');
      const emailInput = document.getElementById('email');
      const messageInput = document.getElementById('message');

      const nameError = document.getElementById('name-error');
      const emailError = document.getElementById('email-error');
      const messageError = document.getElementById('message-error');
      const feedback = document.getElementById('form-feedback');

      nameError.textContent = '';
      emailError.textContent = '';
      messageError.textContent = '';
      feedback.style.display = 'none';

      let isValid = true;

      if (nameInput.value.trim().length < 3) {
        nameError.textContent = 'Adınız en az 3 karakter olmalıdır.';
        isValid = false;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(emailInput.value.trim())) {
        emailError.textContent = 'Geçerli bir e-posta adresi giriniz.';
        isValid = false;
      }

      if (messageInput.value.trim().length < 10) {
        messageError.textContent = 'Mesajınız en az 10 karakter olmalıdır.';
        isValid = false;
      }

      if (isValid) {
        feedback.textContent = 'Teşekkürler, öneriniz başarıyla alındı!';
        feedback.className = 'status-msg success';
        feedback.style.display = 'block';
        contactForm.reset();
      }
    });
  }

  // 6. Ana Sayfa Kısa Bilgiler Kaydırma (Slider)
  const factsSlider = document.getElementById('facts-slider');
  const factsPrev = document.getElementById('facts-prev');
  const factsNext = document.getElementById('facts-next');

  if (factsSlider && factsPrev && factsNext) {
    factsNext.addEventListener('click', () => {
      factsSlider.scrollBy({ left: 344, behavior: 'smooth' });
    });

    factsPrev.addEventListener('click', () => {
      factsSlider.scrollBy({ left: -344, behavior: 'smooth' });
    });
  }

  // 7. Sayfa İçi İlerleme Çubuğu (Scroll Progress Bar)
  const progressBar = document.createElement('div');
  progressBar.className = 'scroll-progress-bar';
  document.body.prepend(progressBar);

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    if (docHeight > 0) {
      const scrolled = (scrollTop / docHeight) * 100;
      progressBar.style.width = `${scrolled}%`;
    }
  });

  // 8. Canlı Kayseri Hava Durumu (Open-Meteo API)
  const weatherBadge = document.querySelector('.weather-badge');
  if (weatherBadge) {
    fetch('https://api.open-meteo.com/v1/forecast?latitude=38.7312&longitude=35.4787&current_weather=true')
      .then((res) => res.json())
      .then((data) => {
        if (data && data.current_weather) {
          const temp = Math.round(data.current_weather.temperature);
          const code = data.current_weather.weathercode;
          let icon = '☀️';
          if (code >= 1 && code <= 3) icon = '⛅';
          else if (code >= 45 && code <= 48) icon = '🌫️';
          else if (code >= 51 && code <= 67) icon = '🌧️';
          else if (code >= 71 && code <= 77) icon = '❄️';
          else if (code >= 80 && code <= 99) icon = '⛈️';

          weatherBadge.textContent = `⛰️ Kayseri • ${temp}°C ${icon}`;
        }
      })
      .catch(() => {
      });
  }
});