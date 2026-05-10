import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Projects } from './pages/projects/projects';
import { Donation } from './pages/donation/donation';
import { Gallery } from './pages/gallery/gallery';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'about', component: About },
    { path: 'projects', component: Projects },
    { path: 'gallery', component: Gallery },
    { path: 'donation', component: Donation },
    { path: '**', redirectTo: '' }
];
