import { Routes } from '@angular/router';
import { AboutComponent } from './pages/about/about.component';
import { ContactComponent } from './pages/contact/contact.component';
import { DonateComponent } from './pages/donate/donate.component';
import { HomeComponent } from './pages/home/home.component';
import { OurWorkComponent } from './pages/our-work/our-work.component';
import { PrivacyComponent } from './pages/privacy/privacy.component';
import { StoriesComponent } from './pages/stories/stories.component';
import { TermsComponent } from './pages/terms/terms.component';
import { TransparencyComponent } from './pages/transparency/transparency.component';
import { VolunteerComponent } from './pages/volunteer/volunteer.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'HopeHands Foundation | Help. Hope. Responsibility.' },
  { path: 'about', component: AboutComponent, title: 'About Us | HopeHands Foundation' },
  { path: 'our-work', component: OurWorkComponent, title: 'Our Work | HopeHands Foundation' },
  { path: 'stories', component: StoriesComponent, title: 'Stories of Hope | HopeHands Foundation' },
  { path: 'donate', component: DonateComponent, title: 'Donate via UPI | HopeHands Foundation' },
  { path: 'transparency', component: TransparencyComponent, title: 'Transparency | HopeHands Foundation' },
  { path: 'volunteer', component: VolunteerComponent, title: 'Volunteer | HopeHands Foundation' },
  { path: 'contact', component: ContactComponent, title: 'Contact | HopeHands Foundation' },
  { path: 'privacy', component: PrivacyComponent, title: 'Privacy Policy | HopeHands Foundation' },
  { path: 'terms', component: TermsComponent, title: 'Terms & Conditions | HopeHands Foundation' },
  { path: '**', redirectTo: '' },
];
