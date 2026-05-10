import { Component, AfterViewInit, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About implements AfterViewInit, OnDestroy {
  private autoPlayInterval: any;

  ngAfterViewInit() {
    this.initCarousel();
    this.initCaptcha();
  }

  ngOnDestroy() {
    if (this.autoPlayInterval) {
      clearInterval(this.autoPlayInterval);
    }
  }

  private initCarousel() {
    const slidesEl = document.getElementById("slides");
    const prevBtn = document.getElementById("prev");
    const nextBtn = document.getElementById("next");
    const dotsEl = document.getElementById("dots");

    if (!slidesEl || !prevBtn || !nextBtn || !dotsEl) return;

    const slides = Array.from(slidesEl.children);
    let index = 0;

    // Create dots
    dotsEl.innerHTML = '';
    slides.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.className = "dot" + (i === 0 ? " active" : "");
      dot.setAttribute("aria-label", `Go to slide ${i + 1}`);
      dot.addEventListener("click", () => goTo(i));
      dotsEl.appendChild(dot);
    });

    const dots = dotsEl.querySelectorAll(".dot");

    const goTo = (i: number) => {
      index = (i + slides.length) % slides.length;
      slidesEl.style.transform = `translateX(-${index * 100}%)`;

      // Update active slide class
      slides.forEach((s, n) => {
        s.classList.toggle("active", n === index);
      });

      // Update active dot class
      dots.forEach((d, n) => {
        d.classList.toggle("active", n === index);
      });
    };

    prevBtn.onclick = () => {
      goTo(index - 1);
      this.resetAutoPlay();
    };

    nextBtn.onclick = () => {
      goTo(index + 1);
      this.resetAutoPlay();
    };

    this.startAutoPlay(goTo, () => index);

    const carouselInner = document.querySelector(".carousel__inner");
    if (carouselInner) {
      carouselInner.addEventListener("mouseenter", () => clearInterval(this.autoPlayInterval));
      carouselInner.addEventListener("mouseleave", () => this.startAutoPlay(goTo, () => index));
    }
  }

  private startAutoPlay(goToFn: (i: number) => void, getIndexFn: () => number) {
    this.autoPlayInterval = setInterval(() => goToFn(getIndexFn() + 1), 6000);
  }

  private resetAutoPlay() {
    // This part is handled by the mouse enter/leave but let's be safe
  }

  private initCaptcha() {
    const modal = document.getElementById("captchaModal");
    const questionEl = document.getElementById("mathQuestion");
    const inputEl = document.getElementById("captchaInput") as HTMLInputElement;
    const verifyBtn = document.getElementById("verifyCaptcha");
    const closeBtn = document.getElementById("closeCaptcha");
    const errorText = document.getElementById("captchaError");
    const certBtns = document.querySelectorAll(".view-btn");

    if (!modal || !questionEl || !inputEl || !verifyBtn || !closeBtn || !errorText) return;

    let correctCaptcha = "";
    let targetUrl = "";

    const generateCaptcha = () => {
      const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // Removed similar looking chars like I, 1, 0, O
      let result = "";
      for (let i = 0; i < 6; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      correctCaptcha = result;
      questionEl.textContent = result;
      inputEl.value = "";
      errorText.classList.remove("active");
    };

    certBtns.forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        targetUrl = (btn as HTMLAnchorElement).href;
        generateCaptcha();
        modal.classList.add("active");
        inputEl.focus();
      });
    });

    closeBtn.onclick = () => {
      modal.classList.remove("active");
    };

    verifyBtn.onclick = () => {
      if (inputEl.value.toUpperCase() === correctCaptcha) {
        modal.classList.remove("active");
        window.open(targetUrl, "_blank");
      } else {
        errorText.classList.add("active");
      }
    };

    inputEl.onkeyup = (e) => {
      if (e.key === "Enter") verifyBtn.click();
    };
  }
}
