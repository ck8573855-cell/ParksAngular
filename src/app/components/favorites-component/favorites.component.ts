// // // import { CommonModule } from '@angular/common';
// // // import { Component, OnInit } from '@angular/core';
// // // import { Router, RouterModule } from '@angular/router';
// // // import ParkDTO from '../../models/dto/parkDTO.model';
// // // import { FavoritesService } from '../../services/favorites.service';

// // // @Component({
// // //   selector: 'app-favorites',
// // //   standalone: true,
// // //   imports: [CommonModule, RouterModule],
// // //   templateUrl: './favorites.component.html',
// // //   styleUrl: './favorites.component.css'
// // // })
// // // export class FavoritesComponent implements OnInit {

// // //   favorites: ParkDTO[] = [];
// // //   loading = false;

// // //   constructor(
// // //     private favoritesService: FavoritesService,
// // //     private router: Router
// // //   ) {}

// // //   ngOnInit(): void {
// // //     this.loadFavorites();
// // //   }

// // //   loadFavorites(): void {
// // //     this.loading = true;
// // //     this.favoritesService.getMyFavorites().subscribe({
// // //       next: (res) => {
// // //         this.favorites = res ?? [];
// // //         this.loading = false;
// // //       },
// // //       error: (err) => {
// // //         console.error('שגיאה בטעינת מועדפים', err);
// // //         this.loading = false;
// // //       }
// // //     });
// // //   }

// // //   openDetails(park: ParkDTO): void {
// // //     if (!park?.id) return;
// // //     this.router.navigate(['/park-details', park.id]);
// // //   }

// // //   remove(park: ParkDTO): void {
// // //     if (!park?.id) return;

// // //     this.favoritesService.removeFromFavorites(park.id).subscribe({
// // //       next: () => {
// // //         this.favorites = this.favorites.filter(p => p.id !== park.id);
// // //       },
// // //       error: (err) => {
// // //         console.error('שגיאה בהסרת מועדף', err);
// // //       }
// // //     });
// // //   }
// // // }
// // import { CommonModule } from '@angular/common';
// // import { Component, OnInit } from '@angular/core';
// // import { Router, RouterModule } from '@angular/router';
// // import ParkDTO from '../../models/dto/parkDTO.model';
// // import { FavoritesService } from '../../services/favorites.service';

// // @Component({
// //   selector: 'app-favorites',
// //   standalone: true,
// //   imports: [CommonModule, RouterModule],
// //   templateUrl: './favorites.component.html',
// //   styleUrl: './favorites.component.css'
// // })
// // export class FavoritesComponent implements OnInit {

// //   favorites: ParkDTO[] = [];
// //   loading = true;

// //   constructor(
// //     private favoritesService: FavoritesService,
// //     private router: Router
// //   ) {}

// //   ngOnInit(): void {
// //     this.loadFavorites();
// //   }

// //   loadFavorites(): void {
// //     this.favoritesService.getMyFavorites().subscribe({
// //       next: (res) => {
// //         console.log('Favorites loaded:', res);
// //         this.favorites = res ?? [];
// //         this.loading = false;
// //       },
// //       error: (err) => {
// //         console.error('Error loading favorites', err);
// //         this.loading = false;
// //       }
// //     });
// //   }

// //   back(): void {
// //     this.router.navigate(['/']);
// //   }

// //   remove(park: ParkDTO): void {
// //     if (!park?.id) return;

// //     this.favoritesService.removeFromFavorites(park.id).subscribe({
// //       next: () => {
// //         alert('הוסר מהמועדפים ❌');
// //         this.loadFavorites(); // רענון הרשימה
// //       },
// //       error: (err) => {
// //         console.error(err);
// //         alert('שגיאה בהסרה');
// //       }
// //     });
// //   }
// // }
// // src/app/components/favorites-component/favorites.component.ts
// // import { CommonModule } from '@angular/common';
// // import { Component, OnInit } from '@angular/core';
// // import { Router, RouterModule } from '@angular/router';
// // import ParkDTO from '../../models/dto/parkDTO.model';
// // import { FavoritesService } from '../../services/favorites.service';

// // @Component({
// //   selector: 'app-favorites',
// //   standalone: true,
// //   imports: [CommonModule, RouterModule],
// //   templateUrl: './favorites.component.html',
// //   styleUrl: './favorites.component.css'
// // })
// // export class FavoritesComponent implements OnInit {

// //   favorites: ParkDTO[] = [];
// //   loading = true;

// //   constructor(
// //     private favoritesService: FavoritesService,
// //     private router: Router
// //   ) {}

// //   ngOnInit(): void {
// //     this.loadFavorites();
// //   }

// //   loadFavorites(): void {
// //     this.loading = true;
// //     this.favoritesService.getMyFavorites().subscribe({
// //       next: (res) => {
// //         console.log('Favorites loaded:', res);
// //         this.favorites = res ?? [];
// //         this.loading = false;
// //       },
// //       error: (err) => {
// //         console.error('Error loading favorites', err);
// //         this.loading = false;
// //       }
// //     });
// //   }

// //   // חזרה לרשימת הפארקים
// //   back(): void {
// //     this.router.navigate(['/parks-list']);
// //   }

// //   // הסרה מהמועדפים
// //   remove(park: ParkDTO): void {
// //     if (!park?.id) return;

// //     this.favoritesService.removeFromFavorites(park.id).subscribe({
// //       next: () => {
// //         alert('הוסר מהמועדפים ❌');
// //         this.loadFavorites(); // רענון
// //       },
// //       error: (err) => {
// //         console.error(err);
// //         alert('שגיאה בהסרה מהמועדפים');
// //       }
// //     });
// //   }
// // }
// import { CommonModule } from '@angular/common';
// import { Component, OnInit } from '@angular/core';
// import { Router, RouterModule } from '@angular/router';
// import ParkDTO from '../../models/dto/parkDTO.model';
// import { FavoritesService } from '../../services/favorites.service';

// @Component({
//   selector: 'app-favorites',
//   standalone: true,
//   imports: [CommonModule, RouterModule],
//   templateUrl: './favorites.component.html',
//   styleUrl: './favorites.component.css'
// })
// export class FavoritesComponent implements OnInit {

//   favorites: ParkDTO[] = [];
//   loading = true;

//   constructor(
//     private favoritesService: FavoritesService,
//     private router: Router
//   ) {}

//   ngOnInit(): void {
//     this.loadFavorites();
//   }

//   loadFavorites(): void {
//     this.favoritesService.getMyFavorites().subscribe({
//       next: (res) => {
//         console.log('Favorites loaded:', res);
//         this.favorites = res ?? [];
//         this.loading = false;
//       },
//       error: (err) => {
//         console.error('Error loading favorites', err);
//         this.loading = false;
//       }
//     });
//   }

//   back(): void {
//     this.router.navigate(['/parks-list']);
//   }

//   openDetails(park: ParkDTO): void {
//     if (!park?.id) return;
//     this.router.navigate(['/park-details', park.id]);
//   }

//   remove(park: ParkDTO): void {
//     if (!park?.id) return;

//     this.favoritesService.removeFromFavorites(park.id).subscribe({
//       next: () => {
//         alert('הוסר מהמועדפים ❌');
//         this.favorites = this.favorites.filter(p => p.id !== park.id);
//       },
//       error: (err) => {
//         console.error(err);
//         alert('שגיאה בהסרה');
//       }
//     });
//   }
// }
// import { CommonModule } from '@angular/common';
// import { Component, OnInit } from '@angular/core';
// import { Router, RouterModule } from '@angular/router';
// import ParkDTO from '../../models/dto/parkDTO.model';
// import { FavoritesService } from '../../services/favorites.service';

// @Component({
//   selector: 'app-favorites',
//   standalone: true,
//   imports: [CommonModule, RouterModule],
//   templateUrl: './favorites.component.html',
//   styleUrl: './favorites.component.css'
// })
// export class FavoritesComponent implements OnInit {

//   favorites: ParkDTO[] = [];
//   loading = true;

//   constructor(
//     private favoritesService: FavoritesService,
//     private router: Router
//   ) {}

//   ngOnInit(): void {
//     this.loadFavorites();
//   }

//   loadFavorites(): void {
//     this.favoritesService.getMyFavorites().subscribe({
//       next: (res) => {
//         console.log('Favorites loaded:', res);
//         this.favorites = res ?? [];
//         this.loading = false;
//       },
//       error: (err) => {
//         console.error('Error loading favorites', err);
//         this.loading = false;
//       }
//     });
//   }

//   back(): void {
//     this.router.navigate(['/parks-list']);
//   }

//   openDetails(park: ParkDTO): void {
//     if (!park?.id) return;
//     this.router.navigate(['/park-details', park.id]);
//   }

//   remove(park: ParkDTO): void {
//     if (!park?.id) return;

//     this.favoritesService.removeFromFavorites(park.id).subscribe({
//       next: () => {
//         alert('הוסר מהמועדפים ❌');
//         this.favorites = this.favorites.filter(p => p.id !== park.id);
//       },
//       error: (err) => {
//         console.error(err);
//         alert('שגיאה בהסרה');
//       }
//     });
//   }
// }
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import ParkDTO from '../../models/dto/parkDTO.model';
import { FavoritesService } from '../../services/favorites.service';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './favorites.component.html',
  styleUrl: './favorites.component.css'
})
export class FavoritesComponent implements OnInit {

  favorites: ParkDTO[] = [];
  loading = true;

  constructor(
    private favoritesService: FavoritesService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadFavorites();
  }

  // טעינת המועדפים מהשרת
  loadFavorites(): void {
    this.loading = true;

    this.favoritesService.getMyFavorites().subscribe({
      next: (res) => {
        console.log('Favorites loaded:', res);
        this.favorites = res ?? [];
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading favorites', err);
        this.loading = false;
        alert('שגיאה בטעינת המועדפים');
      }
    });
  }

  // חזרה לרשימת הפארקים
  back(): void {
    this.router.navigate(['/parks-list']);
  }

  // מעבר למסך פרטי פארק
  openDetails(park: ParkDTO): void {
    if (!park?.id) return;
    this.router.navigate(['/park-details', park.id]);
  }

  // הסרת פארק מרשימת המועדפים
  remove(park: ParkDTO): void {
    if (!park?.id) return;

    this.favoritesService.removeFromFavorites(park.id).subscribe({
      next: () => {
        alert('הפארק הוסר מהמועדפים ❌');
        // מעדכנים את הרשימה המקומית
        this.favorites = this.favorites.filter(p => p.id !== park.id);
      },
      error: (err) => {
        console.error('שגיאה בהסרה מהמועדפים', err);
        alert('שגיאה בהסרה מהמועדפים');
      }
    });
  }
}
