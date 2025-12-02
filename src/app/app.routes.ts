
// import { Routes } from '@angular/router';
// import { ParksListComponent } from './components/parks-list/parks-list.component';
// import { AddParkComponent } from './components/add-park/add-park.component';
// import { SignInComponent } from './auth/sign-in/sign-in.component';
// import { SignUpComponent } from './auth/sign-up/sign-up.component';
// import { ParkDetailsComponent } from './components/park-details/park-details.component';
// import { ReportsListComponent } from './components/reports-list/reports-list.component';
// import { AddReportComponent } from './components/add-report/add-report.component';

// export const routes: Routes = [
//   { path: '', redirectTo: 'sign-in', pathMatch: 'full' },

//   { path: 'sign-in', component: SignInComponent },
//   { path: 'sign-up', component: SignUpComponent },

//   { path: 'add-park', component: AddParkComponent },
//   { path: 'parks-list', component: ParksListComponent },
//   { path: "park-details/:id", component: ParkDetailsComponent },
//   { path: 'reports-list', component: ReportsListComponent }
//   // { path: 'add-report', component: AddReportComponent }
// ];

// import { Routes } from '@angular/router';
// import { ParksListComponent } from './components/parks-list/parks-list.component';
// import { AddParkComponent } from './components/add-park/add-park.component';
// import { SignInComponent } from './auth/sign-in/sign-in.component';
// import { SignUpComponent } from './auth/sign-up/sign-up.component';
// import { ParkDetailsComponent } from './components/park-details/park-details.component';
// import { ReportsListComponent } from './components/reports-list/reports-list.component';
// import { AddReportComponent } from './components/add-report/add-report.component';
// import { RecommendedParksComponent } from './components/recommended-parks/recommended-parks.component'; // 👈 חדש

// export const routes: Routes = [
//   { path: '', redirectTo: 'sign-in', pathMatch: 'full' },

//   { path: 'sign-in', component: SignInComponent },
//   { path: 'sign-up', component: SignUpComponent },

//   { path: 'add-park', component: AddParkComponent },
//   { path: 'parks-list', component: ParksListComponent },
//   { path: 'park-details/:id', component: ParkDetailsComponent },
//   { path: 'reports-list', component: ReportsListComponent },

//   // 🌟 עמוד המומלצים
//   { path: 'recommended', component: RecommendedParksComponent }
//   // { path: 'add-report', component: AddReportComponent }
// ];
// import { Routes } from '@angular/router';
// import { ParksListComponent } from './components/parks-list/parks-list.component';
// import { AddParkComponent } from './components/add-park/add-park.component';
// import { SignInComponent } from './auth/sign-in/sign-in.component';
// import { SignUpComponent } from './auth/sign-up/sign-up.component';
// import { ParkDetailsComponent } from './components/park-details/park-details.component';
// import { ReportsListComponent } from './components/reports-list/reports-list.component';
// import { AddReportComponent } from './components/add-report/add-report.component';
// import { RecommendedParksComponent } from './components/recommended-parks/recommended-parks.component';

// export const routes: Routes = [
//   { path: '', redirectTo: 'sign-in', pathMatch: 'full' },

//   { path: 'sign-in', component: SignInComponent },
//   { path: 'sign-up', component: SignUpComponent },

//   { path: 'add-park', component: AddParkComponent },
//   { path: 'parks-list', component: ParksListComponent },
//   { path: 'park-details/:id', component: ParkDetailsComponent },
//   { path: 'reports-list', component: ReportsListComponent },

//   // 🌟 עמוד המומלצים
//   { path: 'recommended', component: RecommendedParksComponent },
//   // { path: 'add-report', component: AddReportComponent }
// ];
// import { Routes } from '@angular/router';

// import { ParksListComponent } from './components/parks-list/parks-list.component';
// import { FavoritesComponent } from './components/favorites-component/favorites.component';
// import { RecommendedParksComponent } from './components/recommended-parks/recommended-parks.component';

// // רגילים
// import { AddParkComponent } from './components/add-park/add-park.component';
// import { SignInComponent } from './auth/sign-in/sign-in.component';
// import { SignUpComponent } from './auth/sign-up/sign-up.component';
// import { ParkDetailsComponent } from './components/park-details/park-details.component';
// import { ReportsListComponent } from './components/reports-list/reports-list.component';
// import { AddReportComponent } from './components/add-report/add-report.component';

// export const routes: Routes = [
//   { path: '', redirectTo: 'sign-in', pathMatch: 'full' },

//   { path: 'sign-in', component: SignInComponent },
//   { path: 'sign-up', component: SignUpComponent },

//   { path: 'add-park', component: AddParkComponent },
//   { path: 'parks-list', component: ParksListComponent },
//   { path: 'park-details/:id', component: ParkDetailsComponent },
//   { path: 'reports-list', component: ReportsListComponent },

//   { path: 'recommended', component: RecommendedParksComponent },
//   { path: 'favorites', component: FavoritesComponent },
// ];
import { Routes } from '@angular/router';

import { ParksListComponent } from './components/parks-list/parks-list.component';
import { FavoritesComponent } from './components/favorites-component/favorites.component';
import { RecommendedParksComponent } from './components/recommended-parks/recommended-parks.component';

import { AddParkComponent } from './components/add-park/add-park.component';
import { SignInComponent } from './auth/sign-in/sign-in.component';
import { SignUpComponent } from './auth/sign-up/sign-up.component';
import { ParkDetailsComponent } from './components/park-details/park-details.component';
import { ReportsListComponent } from './components/reports-list/reports-list.component';
import { AddReportComponent } from './components/add-report/add-report.component';

export const routes: Routes = [
  { path: '', redirectTo: 'sign-in', pathMatch: 'full' },

  { path: 'sign-in', component: SignInComponent },
  { path: 'sign-up', component: SignUpComponent },

  { path: 'add-park', component: AddParkComponent },
  { path: 'parks-list', component: ParksListComponent },
  { path: 'park-details/:id', component: ParkDetailsComponent },
  { path: 'reports-list', component: ReportsListComponent },
  { path: 'add-report', component: AddReportComponent },

  { path: 'recommended', component: RecommendedParksComponent },
  { path: 'favorites', component: FavoritesComponent },
];
