import { Routes } from '@angular/router';
import {CarbonFootprint} from './features/carbon-footprint/carbon-footprint';
import {LandingPage} from './landing-page/landing-page';

export const routes: Routes = [
  { component: LandingPage , path: ""},
  { component: CarbonFootprint , path: "carbon"},
];
