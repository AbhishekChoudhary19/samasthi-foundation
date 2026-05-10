// @ts-nocheck
import { Component, AfterViewInit } from '@angular/core';
@Component({
  selector: 'app-gallery',
  imports: [],
  templateUrl: './gallery.html',
  styleUrl: './gallery.css',
})
export class Gallery implements AfterViewInit {
  ngAfterViewInit() {
    setTimeout(() => { this.initGallery(); }, 100); 
  }

  initGallery() {
// ── IMAGE DATA ──
    // Using Unsplash nature/farming images as placeholders — replace src with actual site images
    const sections = [
      {
        id: 'grid-krsivana-2022', year: '2022', label: 'Krsivana Launch 2022',
        images: [
          { src: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&q=80', alt: 'Krsivana Launch ceremony' },
          { src: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80', alt: 'Tree saplings' },
          { src: 'https://images.unsplash.com/photo-1592982537447-6f2a6a0a7b2f?w=800&q=80', alt: 'Farmers gathering' },
          { src: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=800&q=80', alt: 'Field preparation' },
          { src: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=800&q=80', alt: 'Community volunteers' },
          { src: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80', alt: 'Green landscape' },
          { src: 'https://images.unsplash.com/photo-1543165944-999a4b72cbdb?w=800&q=80', alt: 'Planting saplings' },
          { src: 'https://images.unsplash.com/photo-1473492201326-7c01dd2e596b?w=800&q=80', alt: 'NSS volunteers' },
          { src: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=800&q=80', alt: 'Launch event' },
        ]
      },
      {
        id: 'grid-trainings', year: '2022', label: 'Trainings',
        images: [
          { src: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&q=80', alt: 'Farmer training session' },
          { src: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80', alt: 'Knowledge sharing' },
          { src: 'https://images.unsplash.com/photo-1559523161-0fc0d8b814f4?w=800&q=80', alt: 'Seed management training' },
          { src: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&q=80', alt: 'Field demonstration' },
          { src: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=800&q=80', alt: 'Community outreach' },
          { src: 'https://images.unsplash.com/photo-1589935447067-5531094415d1?w=800&q=80', alt: 'Workshop' },
        ]
      },
      {
        id: 'grid-soil-testing', year: '2022', label: 'Soil Testing',
        images: [
          { src: 'https://images.unsplash.com/photo-1572099606223-6e29045d7de3?w=800&q=80', alt: 'Soil sample collection' },
          { src: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80', alt: 'Lab analysis' },
          { src: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&q=80', alt: 'Field soil testing' },
          { src: 'https://images.unsplash.com/photo-1485833077593-4278bba3f11f?w=800&q=80', alt: 'Soil health assessment' },
          { src: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=800&q=80', alt: 'Farmer education' },
          { src: 'https://images.unsplash.com/photo-1500673922987-e212871fec22?w=800&q=80', alt: 'Field results' },
          { src: 'https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=800&q=80', alt: 'Nature conservation' },
        ]
      },
      {
        id: 'grid-soil-day', year: '2022', label: 'Soil Day Event',
        images: [
          { src: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800&q=80', alt: 'Children painting school walls' },
          { src: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&q=80', alt: 'School painting event' },
          { src: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80', alt: 'Soil warriors program' },
          { src: 'https://images.unsplash.com/photo-1544717301-9cdcb1f5940f?w=800&q=80', alt: 'Village school Hunasvadi' },
          { src: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80', alt: 'Environmental education' },
          { src: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80', alt: 'Soil Day celebration' },
        ]
      },
      {
        id: 'grid-krsivana-2023', year: '2023', label: 'Krsivana 2023',
        images: [
          { src: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?w=800&q=80', alt: '4000 saplings planted' },
          { src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80', alt: 'Hunasvadi forest planting' },
          { src: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&q=80', alt: 'Agroforestry expansion' },
          { src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80', alt: 'Tree plantation drive' },
          { src: 'https://images.unsplash.com/photo-1418065460487-3e41a6c84dc5?w=800&q=80', alt: 'Forest growth' },
          { src: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&q=80', alt: 'Community participation' },
          { src: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80', alt: 'Green corridor' },
          { src: 'https://images.unsplash.com/photo-1476673160081-cf065607f449?w=800&q=80', alt: 'Farmer coordination' },
          { src: 'https://images.unsplash.com/photo-1440342359743-84fcb8c21f21?w=800&q=80', alt: 'Biodiversity planting' },
          { src: 'https://images.unsplash.com/photo-1547065927-a74f4e0d7c03?w=800&q=80', alt: 'Forest canopy' },
        ]
      },
      {
        id: 'grid-soilday-painting', year: '2023', label: 'Soilday Painting 2023',
        images: [
          { src: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?w=800&q=80', alt: 'School wall painting' },
          { src: 'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=800&q=80', alt: 'Students as soil warriors' },
          { src: 'https://images.unsplash.com/photo-1599640842225-85d111c60e6b?w=800&q=80', alt: 'Art for the earth' },
          { src: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=800&q=80', alt: 'Mural creation' },
          { src: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800&q=80', alt: 'Children creating art' },
          { src: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&q=80', alt: 'School transformation' },
          { src: 'https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?w=800&q=80', alt: 'Environmental awareness' },
          { src: 'https://images.unsplash.com/photo-1544717301-9cdcb1f5940f?w=800&q=80', alt: 'Painted school Hunasvadi' },
        ]
      },
      {
        id: 'grid-krsivana-2025', year: '2025', label: 'Krsivana 2025',
        images: [
          { src: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&q=80', alt: 'Chembenahalli planting' },
          { src: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=800&q=80', alt: '2250 saplings Madhugiri' },
          { src: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&q=80', alt: 'Progressive farmers' },
          { src: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?w=800&q=80', alt: 'New forest area' },
          { src: 'https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=800&q=80', alt: 'Agroforestry 2025' },
          { src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80', alt: 'Forest expansion' },
          { src: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=800&q=80', alt: 'Farmer partnership' },
          { src: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=800&q=80', alt: 'Sustainable agriculture' },
          { src: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80', alt: 'Green Madhugiri' },
        ]
      },
      {
        id: 'grid-agrihack', year: '2025', label: 'AgriHackathon 2025',
        images: [
          { src: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80', alt: 'Hackathon teams' },
          { src: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80', alt: 'Tech solutions for farmers' },
          { src: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80', alt: 'Student presentations' },
          { src: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80', alt: 'AgriHack 2025' },
          { src: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&q=80', alt: 'Innovation session' },
          { src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80', alt: 'College teams' },
          { src: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&q=80', alt: 'Dayananda Sagar event' },
          { src: 'https://images.unsplash.com/photo-1487017159836-4e23ece2e4cf?w=800&q=80', alt: 'KVK knowledge session' },
          { src: 'https://images.unsplash.com/photo-1558403194-611308249627?w=800&q=80', alt: 'Award ceremony' },
          { src: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&q=80', alt: 'Tech and nature' },
        ]
      }
    ];

    // All images flattened for lightbox navigation
    let allImages = [];
    let currentLBIndex = 0;

    // ── BUILD GRIDS ──
    sections.forEach(section => {
      const grid = document.getElementById(section.id)!;
      if (!grid) return;
      section.images.forEach((img, i) => {
        const globalIdx = allImages.length;
        allImages.push({ ...img, label: section.label });

        const item = document.createElement('div');
        item.className = 'photo-item';
        item.style.animationDelay = (i * 0.07) + 's';
        item.dataset.index = globalIdx;
        item.innerHTML = `
      <img src="${img.src}" alt="${img.alt}" loading="lazy"/>
      <div class="photo-overlay">
        <div class="overlay-icon">
          <svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" fill="none" stroke="white" stroke-width="2"/></svg>
        </div>
      </div>
    `;
        item.addEventListener('click', () => openLightbox(globalIdx));
        grid.appendChild(item);
      });
    });

    // ── INTERSECTION OBSERVER FOR ANIMATIONS ──
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          sectionObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.gallery-section')!.forEach(s => sectionObserver.observe(s));

    const cardObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          cardObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.photo-item')!.forEach(c => cardObserver.observe(c));

    // ── PARALLAX ENGINE ──
    const hero = document.getElementById('hero')!;
    const plSky = document.getElementById('pl-sky')!;
    const plFar = document.getElementById('pl-far')!;
    const plMid = document.getElementById('pl-mid')!;
    const plFore = document.getElementById('pl-fore')!;
    const progress = document.getElementById('hero-progress')!;

    let ticking = false;
    let mouseX = 0, mouseY = 0;
    let targetMouseX = 0, targetMouseY = 0;

    // Smooth mouse parallax
    document.addEventListener('mousemove', e => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    function lerp(a, b, t) { return a + (b - a) * t; }

    function onScroll() {
      if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
      }
    }

    function updateParallax() {
      const scrollY = window.scrollY;
      const heroH = hero.offsetHeight;
      const ratio = Math.min(scrollY / heroH, 1);

      // Scroll-based parallax (different speeds per layer)
      plSky.style.transform = `translateY(${scrollY * 0.15}px)`;
      plFar.style.transform = `translateY(${scrollY * 0.28}px)`;
      plMid.style.transform = `translateY(${scrollY * 0.45}px)`;
      plFore.style.transform = `translateY(${scrollY * 0.62}px)`;

      // Progress bar
      if (progress) progress.style.height = (ratio * 100) + '%';

      // Fade out content on scroll
      const content = document.querySelector('.hero-content')!;
      if (content) {
        content.style.opacity = Math.max(1 - ratio * 2, 0);
        content.style.transform = `translateY(${scrollY * 0.18}px)`;
      }

      ticking = false;
    }

    // Mouse parallax (subtle depth shift)
    function animateMouse() {
      mouseX = lerp(mouseX, targetMouseX, 0.06);
      mouseY = lerp(mouseY, targetMouseY, 0.06);

      const mxPx = mouseX * 14;
      const myPx = mouseY * 10;
      if (window.scrollY < hero.offsetHeight) {
        plFar.style.transform = `translate(${mxPx * 0.3}px, ${myPx * 0.3 + window.scrollY * 0.28}px)`;
        plMid.style.transform = `translate(${mxPx * 0.6}px, ${myPx * 0.6 + window.scrollY * 0.45}px)`;
        plFore.style.transform = `translate(${mxPx * 1.2}px, ${myPx * 1.2 + window.scrollY * 0.62}px)`;
      }
      requestAnimationFrame(animateMouse);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    animateMouse();
    updateParallax();

    document.querySelectorAll('.tab-btn')!.forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn')!.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const year = btn.dataset.year;
        document.querySelectorAll('.gallery-section')!.forEach(sec => {
          const secYear = sec.dataset.yearSection;
          const dividers = document.querySelectorAll('.leaf-divider')!;
          if (year === 'all' || secYear === year) {
            sec.style.display = '';
            setTimeout(() => { sec.classList.add('visible'); }, 80);
          } else {
            sec.style.display = 'none';
          }
        });
        // Handle dividers
        document.querySelectorAll('.leaf-divider')!.forEach(d => {
          d.style.display = year === 'all' ? '' : 'none';
        });
      });
    });

    // ── LIGHTBOX ──
    const lightbox = document.getElementById('lightbox')!;
    const lbImg = document.getElementById('lb-img') as HTMLImageElement;
    const lbCap = document.getElementById('lb-caption')!;
    const lbCount = document.getElementById('lb-counter')!;

    function openLightbox(idx) {
      currentLBIndex = idx;
      updateLightbox();
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    function closeLightbox() {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    }
    function updateLightbox() {
      const img = allImages[currentLBIndex];
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lbCap.textContent = img.label + ' — ' + img.alt;
      lbCount.textContent = (currentLBIndex + 1) + ' / ' + allImages.length;
    }

    document.getElementById('lb-close')!.addEventListener('click', closeLightbox);
    document.getElementById('lb-prev')!.addEventListener('click', () => {
      currentLBIndex = (currentLBIndex - 1 + allImages.length) % allImages.length;
      updateLightbox();
    });
    document.getElementById('lb-next')!.addEventListener('click', () => {
      currentLBIndex = (currentLBIndex + 1) % allImages.length;
      updateLightbox();
    });
    lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', e => {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') { currentLBIndex = (currentLBIndex - 1 + allImages.length) % allImages.length; updateLightbox(); }
      if (e.key === 'ArrowRight') { currentLBIndex = (currentLBIndex + 1) % allImages.length; updateLightbox(); }
    });
  

    
  }
}