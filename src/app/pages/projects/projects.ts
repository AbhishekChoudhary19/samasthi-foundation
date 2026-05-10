import { Component, AfterViewInit } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects implements AfterViewInit {
  ngAfterViewInit() {
    this.initFilters();
    this.initModals();
  }

  private initFilters() {
    const filterButtons = document.querySelectorAll('.filters button');
    const projectCards = document.querySelectorAll('.project-card') as NodeListOf<HTMLElement>;

    filterButtons.forEach(button => {
      button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const filter = button.getAttribute('data-filter');

        projectCards.forEach(card => {
          if (filter === 'all' || card.getAttribute('data-category') === filter) {
            card.style.display = 'block';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  private initModals() {
    // We can define global functions on window for the inline onclick handlers in HTML
    (window as any).openModal = (id: string) => {
      const modal = document.getElementById(id);
      if (modal) modal.style.display = 'flex';
    };

    (window as any).closeModal = () => {
      document.querySelectorAll('.modal').forEach((modal: any) => {
        modal.style.display = 'none';
      });
    };

    window.onclick = (event: MouseEvent) => {
      if ((event.target as HTMLElement).classList.contains('modal')) {
        (window as any).closeModal();
      }
    };
  }
}
