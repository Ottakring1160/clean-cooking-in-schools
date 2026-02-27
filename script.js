// ========== Navbar scroll effect ==========
const navbar = document.getElementById('navbar');
function handleNavbarScroll() {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
}
window.addEventListener('scroll', handleNavbarScroll, { passive: true });
handleNavbarScroll();

// ========== Mobile menu ==========
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
mobileMenuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
  const icon = mobileMenuBtn.querySelector('svg');
  icon.innerHTML = mobileMenu.classList.contains('hidden')
    ? '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>'
    : '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>';
});
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
});

// ========== Scroll reveal ==========
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ========== Donate card: amount selection ==========
const amountBtns = document.querySelectorAll('.amount-btn');
const customInput = document.getElementById('custom-amount');
const donateDisplay = document.getElementById('donate-amount-display');

function selectAmount(btn) {
  amountBtns.forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  customInput.value = '';
  donateDisplay.textContent = '$' + Number(btn.dataset.amount).toLocaleString();
}

amountBtns.forEach(btn => {
  btn.addEventListener('click', () => selectAmount(btn));
});

customInput.addEventListener('input', () => {
  amountBtns.forEach(b => b.classList.remove('selected'));
  const val = customInput.value.replace(/[^0-9]/g, '');
  customInput.value = val;
  donateDisplay.textContent = val ? '$' + Number(val).toLocaleString() : '$0';
});

// ========== Donate toggle: one-time / monthly ==========
const btnOnetime = document.getElementById('btn-onetime');
const btnMonthly = document.getElementById('btn-monthly');

function setDonateType(type) {
  if (type === 'onetime') {
    btnOnetime.classList.add('active');
    btnOnetime.classList.add('bg-white', 'text-navy-900', 'shadow-sm');
    btnOnetime.classList.remove('text-gray-500');
    btnMonthly.classList.remove('active', 'bg-white', 'text-navy-900', 'shadow-sm');
    btnMonthly.classList.add('text-gray-500');
  } else {
    btnMonthly.classList.add('active');
    btnMonthly.classList.add('bg-white', 'text-navy-900', 'shadow-sm');
    btnMonthly.classList.remove('text-gray-500');
    btnOnetime.classList.remove('active', 'bg-white', 'text-navy-900', 'shadow-sm');
    btnOnetime.classList.add('text-gray-500');
  }
}

btnOnetime.addEventListener('click', () => setDonateType('onetime'));
btnMonthly.addEventListener('click', () => setDonateType('monthly'));

// ========== Circle progress animation ==========
const circleObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const circles = entry.target.querySelectorAll('.circle-progress');
      circles.forEach(circle => {
        const target = parseFloat(circle.dataset.target);
        setTimeout(() => {
          circle.style.strokeDashoffset = target;
        }, 200);
      });
      circleObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('#impact .grid').forEach(el => circleObserver.observe(el));

// ========== Leaflet Map ==========
function initMap() {
  const map = L.map('school-map', {
    center: [0, 20],
    zoom: 3,
    minZoom: 2,
    maxZoom: 12,
    zoomControl: true,
    scrollWheelZoom: true,
    attributionControl: true
  });

  // Styled tile layer (CartoDB Positron - clean minimal style)
  L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>',
    subdomains: 'abcd',
    maxZoom: 19
  }).addTo(map);

  // School data (placeholder based on PPT countries)
  const schools = [
    // Tanzania (active - real pilot data)
    { lat: -6.8235, lng: 39.2695, name: 'Kibasila Primary School', country: 'Tanzania', status: 'active', type: 'eCooking (grid)', students: 850, desc: 'First pilot school - 50% faster cooking, 70% cost reduction' },
    { lat: -6.7924, lng: 39.2083, name: 'Kigamboni Secondary', country: 'Tanzania', status: 'active', type: 'eCooking (grid)', students: 1200, desc: 'Phase 2 expansion site' },
    { lat: -6.1630, lng: 35.7516, name: 'Dodoma Central Primary', country: 'Tanzania', status: 'active', type: 'eCooking (grid)', students: 680, desc: 'Rural deployment pilot' },
    { lat: -3.3869, lng: 36.6830, name: 'Arusha Model School', country: 'Tanzania', status: 'active', type: 'eCooking (grid)', students: 540, desc: 'Off-grid solar eCooking trial' },
    { lat: -8.9000, lng: 33.4500, name: 'Mbeya District Schools', country: 'Tanzania', status: 'active', type: 'eCooking (grid)', students: 2100, desc: 'Multi-school cluster deployment' },
    // Rwanda (planned)
    { lat: -1.9403, lng: 29.8739, name: 'Kigali Pilot Cluster', country: 'Rwanda', status: 'planned', type: 'eCooking', students: 'TBD', desc: '50 schools planned for 2026 rollout' },
    { lat: -2.3496, lng: 29.8739, name: 'Huye District Schools', country: 'Rwanda', status: 'planned', type: 'eCooking', students: 'TBD', desc: 'Southern province expansion' },
    // Kenya (assessment)
    { lat: -1.2921, lng: 36.8219, name: 'Nairobi County Schools', country: 'Kenya', status: 'assessment', type: 'Under assessment', students: 'TBD', desc: 'Feasibility study in progress' },
    { lat: -0.0917, lng: 34.7680, name: 'Kisumu District', country: 'Kenya', status: 'assessment', type: 'Under assessment', students: 'TBD', desc: 'Lake region readiness assessment' },
    // Uganda
    { lat: 0.3476, lng: 32.5825, name: 'Kampala Urban Schools', country: 'Uganda', status: 'planned', type: 'eCooking', students: 'TBD', desc: 'Expression of interest received' },
    // Zambia
    { lat: -15.3875, lng: 28.3228, name: 'Lusaka Province Schools', country: 'Zambia', status: 'assessment', type: 'Under assessment', students: 'TBD', desc: 'Country readiness profiling' },
    // Ethiopia
    { lat: 9.0250, lng: 38.7469, name: 'Addis Ababa Schools', country: 'Ethiopia', status: 'assessment', type: 'Under assessment', students: 'TBD', desc: 'Stakeholder mapping underway' },
    // Sierra Leone
    { lat: 8.4606, lng: -13.2317, name: 'Freetown Schools', country: 'Sierra Leone', status: 'planned', type: 'LPG transition', students: 'TBD', desc: 'Biomass-to-LPG pathway study' },
    // Niger
    { lat: 13.5117, lng: 2.1251, name: 'Niamey District', country: 'Niger', status: 'assessment', type: 'Under assessment', students: 'TBD', desc: 'Early engagement phase' },
    // Fiji
    { lat: -18.1416, lng: 178.4419, name: 'Suva School Cluster', country: 'Fiji', status: 'planned', type: 'eCooking (solar)', students: 'TBD', desc: 'Pacific Islands pilot design' },
    // Cambodia
    { lat: 11.5564, lng: 104.9282, name: 'Phnom Penh Schools', country: 'Cambodia', status: 'assessment', type: 'Under assessment', students: 'TBD', desc: 'SE Asia feasibility study' },
    // Philippines
    { lat: 14.5995, lng: 120.9842, name: 'Manila Metro Schools', country: 'Philippines', status: 'assessment', type: 'Under assessment', students: 'TBD', desc: 'Expression of interest phase' },
    // Brazil
    { lat: -15.7975, lng: -47.8919, name: 'Brasilia Federal Schools', country: 'Brazil', status: 'planned', type: 'eCooking', students: 'TBD', desc: 'COP30 commitment follow-up' },
  ];

  // Custom marker icons
  function createMarkerIcon(status) {
    const cls = status === 'active' ? 'custom-marker' :
                status === 'planned' ? 'custom-marker planned' :
                'custom-marker assessment';
    return L.divIcon({ className: cls, iconSize: [16, 16] });
  }

  // Add markers
  schools.forEach(school => {
    const marker = L.marker([school.lat, school.lng], {
      icon: createMarkerIcon(school.status)
    }).addTo(map);

    const statusLabel = school.status === 'active' ? '<span style="color:#00A878;font-weight:600;">Active</span>' :
                        school.status === 'planned' ? '<span style="color:#F26522;font-weight:600;">Planned</span>' :
                        '<span style="color:#F5A623;font-weight:600;">Assessment</span>';

    const studentsText = school.students === 'TBD' ? 'TBD' : school.students.toLocaleString() + ' students';

    marker.bindPopup(`
      <div class="school-popup">
        <div class="country">${school.country}</div>
        <h4>${school.name}</h4>
        <p>${school.desc}</p>
        <div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap;">
          <span class="tag">${school.type}</span>
          <span class="tag">${studentsText}</span>
        </div>
        <div style="margin-top:8px;font-size:12px;">${statusLabel}</div>
      </div>
    `, { closeButton: false, maxWidth: 280 });
  });

  // Fit bounds to show all markers
  const bounds = L.latLngBounds(schools.map(s => [s.lat, s.lng]));
  map.fitBounds(bounds, { padding: [50, 50], maxZoom: 5 });
}

// Init map when section is visible (lazy load)
const mapObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      initMap();
      mapObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
const mapEl = document.getElementById('school-map');
if (mapEl) mapObserver.observe(mapEl);

// ========== Smooth scroll ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
