import { Component, AfterViewInit } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements AfterViewInit {
  ngAfterViewInit() {
    const track = document.getElementById('track');
    if (!track) return;
    const cards = Array.from(track.children) as HTMLElement[];
    const prev = document.getElementById('prev') as HTMLButtonElement | null;
    const next = document.getElementById('next') as HTMLButtonElement | null;
    const dotsBox = document.getElementById('dots');

    const isMobile = () => matchMedia('(max-width:767px)').matches;

    cards.forEach((_, i) => {
      const dot = document.createElement('span');
      dot.className = 'dot';
      dot.onclick = () => activate(i, true);
      if (dotsBox) dotsBox.appendChild(dot);
    });
    const dots = dotsBox ? Array.from(dotsBox.children) as HTMLElement[] : [];

    let current = 0;

    function center(i: number) {
      if (!track || !track.parentElement) return;
      const card = cards[i];
      if (!card) return;

      const axis = isMobile() ? 'top' : 'left';
      const size = isMobile() ? 'clientHeight' : 'clientWidth';
      const start = isMobile() ? card.offsetTop : card.offsetLeft;

      track.parentElement.scrollTo({
        [axis]: start - (track.parentElement[size] / 2 - card[size] / 2),
        behavior: 'smooth'
      });
    }

    function toggleUI(i: number) {
      cards.forEach((c, k) => {
        if (k === i) c.setAttribute('active', 'true');
        else c.removeAttribute('active');
      });
      dots.forEach((d, k) => d.classList.toggle('active', k === i));
      if (prev) prev.disabled = i === 0;
      if (next) next.disabled = i === cards.length - 1;
    }

    function activate(i: number, scroll = true) {
      if (i === current) return;
      current = i;
      toggleUI(i);
      if (scroll) center(i);
    }

    function go(step: number) {
      activate(Math.min(Math.max(current + step, 0), cards.length - 1), true);
    }

    if (prev) prev.onclick = () => go(-1);
    if (next) next.onclick = () => go(1);

    window.addEventListener('keydown', (e) => {
      if (['ArrowRight', 'ArrowDown'].includes(e.key)) go(1);
      if (['ArrowLeft', 'ArrowUp'].includes(e.key)) go(-1);
    });

    cards.forEach((card, i) => {
      card.addEventListener('click', () => activate(i, true));
      card.addEventListener('mouseenter', () => !isMobile() && activate(i, true));
    });

    let sx = 0, sy = 0;
    track.addEventListener('touchstart', (e) => {
      sx = e.touches[0].clientX;
      sy = e.touches[0].clientY;
    }, { passive: true });

    track.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - sx;
      const dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(isMobile() ? dy : dx) > 60) go((isMobile() ? dy : dx) > 0 ? -1 : 1);
    }, { passive: true });


    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          // Once animated, we can stop observing
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .ms-node');
    revealElements.forEach(el => observer.observe(el));

    if (isMobile() && dotsBox) dotsBox.style.display = 'none';

    toggleUI(0);
    center(0);

    window.addEventListener('resize', () => center(current));
  }
}
