'use strict';

/* =========================================================
   DATA — DESTINATIONS
   ========================================================= */
const destinations = [
  {
    id: 'marrakech',
    name: 'Marrakech',
    category: 'villes',
    tag: 'Ville Impériale',
    image: 'https://images.unsplash.com/photo-1597212720128-3f0382353466?q=80&w=2069&auto=format&fit=crop',
    shortDesc: "La ville rouge : place Jemaa el-Fna, souks labyrinthiques et jardins secrets.",
    fullDesc: "Marrakech envoûte dès la première visite. Entre les remparts ocre, les jardins Majorelle, les ruelles animées de la médina et les terrasses où l'on regarde le soleil se coucher sur la place Jemaa el-Fna, la ville impériale mêle effervescence populaire et raffinement des riads.",
    price: 'À partir de 450 MAD / nuit',
    duration: '3 à 5 jours conseillés',
    bestTime: 'Idéal de mars à mai et de septembre à novembre',
    highlight: 'Incontournable : la médina classée à l\'UNESCO'
  },
  {
    id: 'chefchaouen',
    name: 'Chefchaouen',
    category: 'montagne',
    tag: 'Montagne',
    image: 'https://images.unsplash.com/photo-1553913861-c0fddf2619ee?q=80&w=1974&auto=format&fit=crop',
    shortDesc: "La perle bleue nichée dans le Rif, entre ruelles indigo et montagnes verdoyantes.",
    fullDesc: "Perchée dans les montagnes du Rif, Chefchaouen se distingue par ses maisons peintes dans toutes les nuances de bleu. Flâner dans ses ruelles pavées, découvrir ses cafés perchés et partir en randonnée dans le parc national de Talassemtane en font une étape hors du temps.",
    price: 'À partir de 300 MAD / nuit',
    duration: '2 à 3 jours conseillés',
    bestTime: 'Idéal d\'avril à juin et en septembre',
    highlight: 'Incontournable : la Kasbah et ses jardins andalous'
  },
  {
    id: 'fes',
    name: 'Fès',
    category: 'villes',
    tag: 'Ville Impériale',
    image: 'https://images.unsplash.com/photo-1585036156171-384164a8c675?q=80&w=1974&auto=format&fit=crop',
    shortDesc: "La plus ancienne médina du monde, capitale spirituelle et intellectuelle du royaume.",
    fullDesc: "Fès est un voyage dans le temps. Sa médina, Fès el-Bali, est l'un des plus grands espaces piétons du monde et abrite la plus ancienne université encore en activité. Tanneries traditionnelles, médersas ornées et échoppes d'artisans y composent un tableau vivant et authentique.",
    price: 'À partir de 380 MAD / nuit',
    duration: '2 à 4 jours conseillés',
    bestTime: 'Idéal de mars à mai et d\'octobre à novembre',
    highlight: 'Incontournable : les tanneries Chouara'
  },
  {
    id: 'merzouga',
    name: 'Merzouga',
    category: 'desert',
    tag: 'Désert',
    image: 'https://images.unsplash.com/photo-1509023464722-18d996393ca8?q=80&w=2070&auto=format&fit=crop',
    shortDesc: "Porte d'entrée des dunes de l'Erg Chebbi, nuits étoilées et bivouacs berbères.",
    fullDesc: "Merzouga est le point de départ idéal pour s'aventurer dans les dunes dorées de l'Erg Chebbi. Randonnée à dos de dromadaire au coucher du soleil, nuit sous une tente berbère à la belle étoile et musique gnaoua autour du feu : le Sahara marocain dans toute sa splendeur.",
    price: 'À partir de 550 MAD / nuit (bivouac inclus)',
    duration: '2 jours / 1 nuit minimum',
    bestTime: 'Idéal d\'octobre à avril (évitez l\'été)',
    highlight: 'Incontournable : le lever de soleil sur les dunes'
  },
  {
    id: 'agadir',
    name: 'Agadir',
    category: 'cote',
    tag: 'Côte',
    image: 'https://images.unsplash.com/photo-1553603227-2358aabe821e?q=80&w=2070&auto=format&fit=crop',
    shortDesc: "Longue plage atlantique, climat doux toute l'année et ambiance balnéaire décontractée.",
    fullDesc: "Reconstruite après le séisme de 1960, Agadir offre aujourd'hui une vaste promenade en bord de mer, un climat particulièrement clément et une atmosphère résolument tournée vers la détente : surf, golf, marché aux poissons et excursions vers la vallée du Paradis.",
    price: 'À partir de 400 MAD / nuit',
    duration: '3 à 6 jours conseillés',
    bestTime: 'Agréable toute l\'année',
    highlight: 'Incontournable : le coucher de soleil sur la marina'
  },
  {
    id: 'essaouira',
    name: 'Essaouira',
    category: 'cote',
    tag: 'Côte',
    image: 'https://images.unsplash.com/photo-1560329072-17f59dcd30a4?q=80&w=2070&auto=format&fit=crop',
    shortDesc: "Cité fortifiée balayée par les alizés, port de pêche coloré et spots de surf réputés.",
    fullDesc: "Ancienne Mogador, Essaouira séduit par ses remparts battus par l'Atlantique, ses ruelles blanches et bleues classées à l'UNESCO, son port de pêche animé dès l'aube et ses vents constants qui en font un paradis du kitesurf et de la planche à voile.",
    price: 'À partir de 350 MAD / nuit',
    duration: '2 à 4 jours conseillés',
    bestTime: 'Idéal d\'avril à octobre pour les sports nautiques',
    highlight: 'Incontournable : les remparts et le port aux mouettes'
  },
  {
    id: 'ouarzazate',
    name: 'Ouarzazate',
    category: 'desert',
    tag: 'Désert',
    image: 'https://images.unsplash.com/photo-1591004473404-e719c453feb3?q=80&w=2070&auto=format&fit=crop',
    shortDesc: "Porte du désert et capitale marocaine du cinéma, face à la kasbah d'Aït Ben Haddou.",
    fullDesc: "Surnommée « la porte du désert », Ouarzazate est célèbre pour ses studios de cinéma et sa proximité avec la kasbah d'Aït Ben Haddou, splendide village fortifié en pisé classé à l'UNESCO. Un décor spectaculaire pour qui aime l'histoire et l'architecture berbère.",
    price: 'À partir de 320 MAD / nuit',
    duration: '1 à 2 jours conseillés',
    bestTime: 'Idéal de mars à mai et de septembre à novembre',
    highlight: 'Incontournable : la kasbah d\'Aït Ben Haddou'
  },
  {
    id: 'imlil',
    name: 'Imlil',
    category: 'montagne',
    tag: 'Montagne',
    image: 'https://images.unsplash.com/photo-1518368199264-97f4e6c5c8e5?q=80&w=1974&auto=format&fit=crop',
    shortDesc: "Village de départ vers le Toubkal, plus haut sommet d'Afrique du Nord.",
    fullDesc: "Nichée au cœur du Haut Atlas, Imlil est le camp de base des trekkeurs qui partent à l'assaut du Jbel Toubkal (4 167 m). Vergers de noyers, villages berbères en terrasses et gîtes chaleureux font de ce village une invitation à la randonnée et à la rencontre.",
    price: 'À partir de 280 MAD / nuit',
    duration: '2 à 4 jours conseillés',
    bestTime: 'Idéal de mai à octobre pour le trek',
    highlight: 'Incontournable : l\'ascension du Jbel Toubkal'
  }
];

/* =========================================================
   DATA — TESTIMONIALS
   ========================================================= */
const testimonials = [
  {
    name: 'Claire Dubosc',
    role: 'Voyageuse — Lyon, France',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop',
    rating: 5,
    text: "Un voyage organisé à la perfection. Le désert de Merzouga restera gravé dans ma mémoire : le silence des dunes au lever du soleil est indescriptible. Notre guide connaissait chaque recoin et chaque histoire du Maroc."
  },
  {
    name: 'Thomas Herrera',
    role: 'Voyageur — Madrid, Espagne',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1974&auto=format&fit=crop',
    rating: 5,
    text: "Chefchaouen et Fès nous ont complètement conquis. L'équipe de Maroc Oasis a su adapter l'itinéraire à nos envies en temps réel. Un service humain, réactif et passionné. Nous reviendrons c'est certain !"
  },
  {
    name: 'Aïcha Benali',
    role: 'Voyageuse — Bruxelles, Belgique',
    photo: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=1974&auto=format&fit=crop',
    rating: 4,
    text: "Retour aux sources magnifique dans mon pays d'origine. Les adresses de riads à Marrakech étaient exceptionnelles et le rapport qualité-prix imbattable. Petit bémol sur les temps de trajet, mais l'expérience globale est superbe."
  }
];

/* =========================================================
   HEADER — sticky style + active link on scroll
   ========================================================= */
const siteHeader = document.getElementById('siteHeader');
const navLinkEls = document.querySelectorAll('.nav-link');
const sectionsForNav = ['accueil', 'destinations', 'culture', 'temoignages', 'contact']
  .map(id => document.getElementById(id))
  .filter(Boolean);

function handleHeaderScroll() {
  siteHeader.classList.toggle('scrolled', window.scrollY > 40);

  let currentId = sectionsForNav[0]?.id;
  const scrollPos = window.scrollY + 140;

  sectionsForNav.forEach(section => {
    if (section.offsetTop <= scrollPos) currentId = section.id;
  });

  navLinkEls.forEach(link => {
    link.classList.toggle('active-link', link.getAttribute('href') === `#${currentId}`);
  });
}

window.addEventListener('scroll', handleHeaderScroll, { passive: true });
handleHeaderScroll();

/* =========================================================
   MOBILE HAMBURGER MENU
   ========================================================= */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

function closeMobileMenu() {
  navLinks.classList.remove('open');
  hamburger.classList.remove('open');
  hamburger.setAttribute('aria-expanded', 'false');
}

hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
});

navLinkEls.forEach(link => link.addEventListener('click', closeMobileMenu));

/* =========================================================
   HERO CTA — smooth scroll (native scroll-behavior already
   handles this via href="#destinations", kept for clarity)
   ========================================================= */
document.getElementById('heroCta').addEventListener('click', (e) => {
  e.preventDefault();
  document.getElementById('destinations').scrollIntoView({ behavior: 'smooth' });
});

/* =========================================================
   DESTINATIONS — render + filter
   ========================================================= */
const destinationsGrid = document.getElementById('destinationsGrid');
const filterButtons = document.querySelectorAll('.filter-btn');

function createDestinationCard(dest) {
  const card = document.createElement('article');
  card.className = 'destination-card';
  card.dataset.category = dest.category;

  card.innerHTML = `
    <div class="card-image">
      <img src="${dest.image}" alt="${dest.name} — ${dest.tag}" loading="lazy">
      <span class="card-tag">${dest.tag}</span>
    </div>
    <div class="card-body">
      <h3>${dest.name}</h3>
      <p>${dest.shortDesc}</p>
      <div class="card-footer">
        <span class="card-price">${dest.price}</span>
        <button class="card-btn" data-id="${dest.id}">Voir les détails</button>
      </div>
    </div>
  `;
  return card;
}

function renderDestinations(list) {
  destinationsGrid.innerHTML = '';
  const fragment = document.createDocumentFragment();
  list.forEach(dest => fragment.appendChild(createDestinationCard(dest)));
  destinationsGrid.appendChild(fragment);
}

renderDestinations(destinations);

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    const filtered = filter === 'tous'
      ? destinations
      : destinations.filter(d => d.category === filter);

    renderDestinations(filtered);
  });
});

/* =========================================================
   DESTINATION MODAL
   ========================================================= */
const modalOverlay = document.getElementById('modalOverlay');
const modalImage = document.getElementById('modalImage');
const modalTag = document.getElementById('modalTag');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const modalInfoList = document.getElementById('modalInfoList');
const modalPrice = document.getElementById('modalPrice');
const modalClose = document.getElementById('modalClose');

function openModal(dest) {
  modalImage.src = dest.image;
  modalImage.alt = dest.name;
  modalTag.textContent = dest.tag;
  modalTitle.textContent = dest.name;
  modalDescription.textContent = dest.fullDesc;
  modalPrice.textContent = dest.price;

  modalInfoList.innerHTML = `
    <li>${dest.duration}</li>
    <li>${dest.bestTime}</li>
    <li>${dest.highlight}</li>
  `;

  modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

destinationsGrid.addEventListener('click', (e) => {
  const btn = e.target.closest('.card-btn');
  if (!btn) return;
  const dest = destinations.find(d => d.id === btn.dataset.id);
  if (dest) openModal(dest);
});

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modalOverlay.classList.contains('open')) closeModal();
});

/* =========================================================
   TESTIMONIALS SLIDER
   ========================================================= */
const testimonialTrack = document.getElementById('testimonialTrack');
const sliderDots = document.getElementById('sliderDots');
const prevBtn = document.getElementById('prevTestimonial');
const nextBtn = document.getElementById('nextTestimonial');

let currentSlide = 0;
let autoplayInterval = null;

function renderTestimonials() {
  testimonialTrack.innerHTML = testimonials.map((t, i) => `
    <div class="testimonial-slide ${i === 0 ? 'active' : ''}" data-index="${i}">
      <div class="testimonial-photo"><img src="${t.photo}" alt="${t.name}" loading="lazy"></div>
      <div class="testimonial-stars">${'★'.repeat(t.rating)}${'☆'.repeat(5 - t.rating)}</div>
      <p class="testimonial-text">« ${t.text} »</p>
      <span class="testimonial-name">${t.name}</span>
      <span class="testimonial-role">${t.role}</span>
    </div>
  `).join('');

  sliderDots.innerHTML = testimonials.map((_, i) => `
    <button class="dot ${i === 0 ? 'active' : ''}" data-index="${i}" aria-label="Aller au témoignage ${i + 1}"></button>
  `).join('');
}

function goToSlide(index) {
  const slides = testimonialTrack.querySelectorAll('.testimonial-slide');
  const dots = sliderDots.querySelectorAll('.dot');

  currentSlide = (index + testimonials.length) % testimonials.length;

  slides.forEach((slide, i) => slide.classList.toggle('active', i === currentSlide));
  dots.forEach((dot, i) => dot.classList.toggle('active', i === currentSlide));
}

function startAutoplay() {
  stopAutoplay();
  autoplayInterval = setInterval(() => goToSlide(currentSlide + 1), 6000);
}
function stopAutoplay() {
  if (autoplayInterval) clearInterval(autoplayInterval);
}

renderTestimonials();
startAutoplay();

prevBtn.addEventListener('click', () => { goToSlide(currentSlide - 1); startAutoplay(); });
nextBtn.addEventListener('click', () => { goToSlide(currentSlide + 1); startAutoplay(); });

sliderDots.addEventListener('click', (e) => {
  const dot = e.target.closest('.dot');
  if (!dot) return;
  goToSlide(Number(dot.dataset.index));
  startAutoplay();
});

/* =========================================================
   CONTACT FORM — validation + success message
   ========================================================= */
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

const fullNameInput = document.getElementById('fullName');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

function setFieldError(input, errorEl, message) {
  input.closest('.form-group').classList.toggle('invalid', Boolean(message));
  errorEl.textContent = message || '';
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  formSuccess.classList.remove('show');

  let isValid = true;

  if (fullNameInput.value.trim().length < 2) {
    setFieldError(fullNameInput, document.getElementById('errorFullName'), 'Merci d\'indiquer votre nom complet.');
    isValid = false;
  } else {
    setFieldError(fullNameInput, document.getElementById('errorFullName'), '');
  }

  if (!isValidEmail(emailInput.value)) {
    setFieldError(emailInput, document.getElementById('errorEmail'), 'Merci de saisir une adresse email valide.');
    isValid = false;
  } else {
    setFieldError(emailInput, document.getElementById('errorEmail'), '');
  }

  if (messageInput.value.trim().length < 10) {
    setFieldError(messageInput, document.getElementById('errorMessage'), 'Votre message doit contenir au moins 10 caractères.');
    isValid = false;
  } else {
    setFieldError(messageInput, document.getElementById('errorMessage'), '');
  }

  if (!isValid) return;

  formSuccess.classList.add('show');
  contactForm.reset();

  setTimeout(() => formSuccess.classList.remove('show'), 6000);
});

[fullNameInput, emailInput, messageInput].forEach(input => {
  input.addEventListener('input', () => {
    input.closest('.form-group').classList.remove('invalid');
    const errorId = `error${input.id.charAt(0).toUpperCase()}${input.id.slice(1)}`;
    const errorEl = document.getElementById(errorId);
    if (errorEl) errorEl.textContent = '';
  });
});

/* =========================================================
   FOOTER — dynamic year + back to top
   ========================================================= */
document.getElementById('currentYear').textContent = new Date().getFullYear();

const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  backToTopBtn.classList.toggle('show', window.scrollY > 500);
}, { passive: true });

backToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
