// // // // // import { Component, OnInit } from '@angular/core';
// // // // // import { Router, RouterModule } from '@angular/router';
// // // // // import { ParksService } from '../../services/parks.service';
// // // // // import ParkDTO from '../../models/dto/parkDTO.model';
// // // // // import { AuthService } from '../../services/auth.service';

// // // // // @Component({
// // // // //   selector: 'app-parks-list',
// // // // //   imports: [RouterModule],
// // // // //   templateUrl: './parks-list.component.html',
// // // // //   styleUrl: './parks-list.component.css',
// // // // // })
// // // // // export class ParksListComponent implements OnInit {
// // // // //   public parksList: ParkDTO[] = [];

// // // // //   constructor(
// // // // //     private router: Router,
// // // // //     private _parksService: ParksService,
// // // // //     private authService: AuthService
// // // // //   ) {}

// // // // //   ngOnInit(): void {
// // // // //     this._parksService.getParks().subscribe({
// // // // //       next: (res) => {
// // // // //         this.parksList = res;
// // // // //       },
// // // // //       error: (err) => {
// // // // //         console.log(err);
// // // // //       },
// // // // //     });
// // // // //   }

// // // // //   onSignOut() {
// // // // //     this.authService.signOut().subscribe({
// // // // //       next: () => this.router.navigate(['/sign-in']),
// // // // //       error: () => alert('שגיאה בהתנתקות'),
// // // // //     });
// // // // //   }

// // // // //   showDetails(park: ParkDTO) {
// // // // //     this.router.navigate(['/park-details', park.id]);
// // // // //   }
// // // // // }
// // // // // import { CommonModule } from '@angular/common'; // 👈 להוסיף
// // // // // import { Component, OnInit } from '@angular/core';
// // // // // import { Router, RouterModule } from '@angular/router';
// // // // // import { ParksService } from '../../services/parks.service';
// // // // // import ParkDTO from '../../models/dto/parkDTO.model';
// // // // // import { AuthService } from '../../services/auth.service';

// // // // // @Component({
// // // // //   selector: 'app-parks-list',
// // // // //   standalone: true,
// // // // //   imports: [
// // // // //     CommonModule,    // 👈 להוסיף
// // // // //     RouterModule
// // // // //   ],
// // // // //   templateUrl: './parks-list.component.html',
// // // // //   styleUrl: './parks-list.component.css'
// // // // // })
// // // // // export class ParksListComponent implements OnInit {

// // // // //   parksList: ParkDTO[] = [];
// // // // //   searchTerm = '';

// // // // //   constructor(
// // // // //     private router: Router,
// // // // //     private parksService: ParksService,
// // // // //     private authService: AuthService
// // // // //   ) {}

// // // // //   ngOnInit(): void {
// // // // //     this.loadAllParks();
// // // // //   }

// // // // //   private loadAllParks(): void {
// // // // //     this.parksService.getParks().subscribe({
// // // // //       next: (res) => {
// // // // //         this.parksList = res ?? [];
// // // // //       },
// // // // //       error: (err) => {
// // // // //         console.error(err);
// // // // //       }
// // // // //     });
// // // // //   }

// // // // //   onSearchChange(term: string): void {
// // // // //     this.searchTerm = term;

// // // // //     if (!term || term.length < 2) {
// // // // //       this.loadAllParks();
// // // // //       return;
// // // // //     }

// // // // //     this.parksService.searchParks(term).subscribe({
// // // // //       next: (res) => {
// // // // //         this.parksList = res ?? [];
// // // // //       },
// // // // //       error: (err) => {
// // // // //         console.error('שגיאה בחיפוש', err);
// // // // //       }
// // // // //     });
// // // // //   }

// // // // //   onSignOut(): void {
// // // // //     this.authService.signOut().subscribe({
// // // // //       next: () => this.router.navigate(['/sign-in']),
// // // // //       error: () => alert('שגיאה בהתנתקות')
// // // // //     });
// // // // //   }

// // // // //   showDetails(park: ParkDTO): void {
// // // // //     if (!park?.id) return;
// // // // //     this.router.navigate(['/park-details', park.id]);
// // // // //   }
// // // // // }
// // // // import { CommonModule } from '@angular/common';
// // // // import { Component, OnInit } from '@angular/core';
// // // // import { Router, RouterModule } from '@angular/router';
// // // // import { ParksService } from '../../services/parks.service';
// // // // import ParkDTO from '../../models/dto/parkDTO.model';
// // // // import { AuthService } from '../../services/auth.service';

// // // // @Component({
// // // //   selector: 'app-parks-list',
// // // //   standalone: true,
// // // //   imports: [CommonModule, RouterModule],
// // // //   templateUrl: './parks-list.component.html',
// // // //   styleUrl: './parks-list.component.css'
// // // // })
// // // // export class ParksListComponent implements OnInit {

// // // //   parksList: ParkDTO[] = [];
// // // //   searchTerm = '';

// // // //   constructor(
// // // //     private router: Router,
// // // //     private parksService: ParksService,
// // // //     private authService: AuthService
// // // //   ) {}

// // // //   ngOnInit(): void {
// // // //     this.loadAllParks();
// // // //   }

// // // //   private loadAllParks(): void {
// // // //     this.parksService.getParks().subscribe({
// // // //       next: (res) => {
// // // //         this.parksList = res ?? [];
// // // //       },
// // // //       error: (err) => {
// // // //         console.error('שגיאה בטעינת פארקים', err);
// // // //       }
// // // //     });
// // // //   }

// // // //   onSearchChange(term: string): void {
// // // //     this.searchTerm = term;

// // // //     if (!term || term.length < 2) {
// // // //       this.loadAllParks();
// // // //       return;
// // // //     }

// // // //     this.parksService.searchParks(term).subscribe({
// // // //       next: (res) => {
// // // //         this.parksList = res ?? [];
// // // //       },
// // // //       error: (err) => {
// // // //         console.error('שגיאה בחיפוש', err);
// // // //       }
// // // //     });
// // // //   }

// // // //   onSignOut(): void {
// // // //     this.authService.signOut().subscribe({
// // // //       next: () => this.router.navigate(['/sign-in']),
// // // //       error: () => alert('שגיאה בהתנתקות')
// // // //     });
// // // //   }

// // // //   showDetails(park: ParkDTO): void {
// // // //     if (!park?.id) return;
// // // //     this.router.navigate(['/park-details', park.id]);
// // // //   }
// // // // }
// // // import { Component, OnInit } from '@angular/core';
// // // import { Router, RouterModule } from '@angular/router';
// // // import { FormsModule } from '@angular/forms';         // 👈 חשוב בשביל ngModel
// // // import ParkDTO from '../../models/dto/parkDTO.model';
// // // import { ParksService } from '../../services/parks.service';

// // // @Component({
// // //   selector: 'app-parks-list',
// // //   standalone: true,
// // //   imports: [RouterModule, FormsModule],               // 👈 חשוב!
// // //   templateUrl: './parks-list.component.html',
// // //   styleUrl: './parks-list.component.css'
// // // })
// // // export class ParksListComponent implements OnInit {

// // //   parksList: ParkDTO[] = [];
// // //   allParks: ParkDTO[] = [];      // לשמירת כל הפארקים
// // //   searchTerm: string = '';       // מה שכתבת בתיבת חיפוש

// // //   constructor(
// // //     private router: Router,
// // //     private parksService: ParksService
// // //   ) {}

// // //   ngOnInit(): void {
// // //     this.loadAllParks();
// // //   }

// // //   // טעינת כל הפארקים מהשרת
// // //   loadAllParks(): void {
// // //     this.parksService.getParks().subscribe({
// // //       next: (res) => {
// // //         this.parksList = res;
// // //         this.allParks = res;
// // //       },
// // //       error: (err) => {
// // //         console.error('Error loading parks', err);
// // //       }
// // //     });
// // //   }

// // //   // מופעל כל פעם שהטקסט בחיפוש משתנה
// // //   onSearchChange(value: string): void {
// // //     const term = value.trim();
// // //     this.searchTerm = term;

// // //     // אם ריק – להחזיר לרשימה מלאה
// // //     if (!term) {
// // //       this.parksList = this.allParks;
// // //       return;
// // //     }

// // //     this.parksService.searchParks(term).subscribe({
// // //       next: (res) => {
// // //         this.parksList = res;
// // //       },
// // //       error: (err) => {
// // //         console.error('Search error', err);
// // //       }
// // //     });
// // //   }

// // //   showDetails(park: ParkDTO): void {
// // //     this.router.navigate(['/park-details', park.id]);
// // //   }
// // // }
// // import { CommonModule } from '@angular/common';
// // import { Component, OnInit } from '@angular/core';
// // import { Router, RouterModule } from '@angular/router';
// // import { FormsModule } from '@angular/forms';
// // import ParkDTO from '../../models/dto/parkDTO.model';
// // import { ParksService } from '../../services/parks.service';
// // import { AuthService } from '../../services/auth.service';

// // @Component({
// //   selector: 'app-parks-list',
// //   standalone: true,
// //   imports: [CommonModule, RouterModule, FormsModule],
// //   templateUrl: './parks-list.component.html',
// //   styleUrl: './parks-list.component.css'
// // })
// // export class ParksListComponent implements OnInit {

// //   parksList: ParkDTO[] = [];
// //   allParks: ParkDTO[] = [];
// //   searchTerm: string = '';

// //   constructor(
// //     private router: Router,
// //     private parksService: ParksService,
// //     private authService: AuthService
// //   ) {}

// //   ngOnInit(): void {
// //     this.loadAllParks();
// //   }

// //   // טעינת כל הפארקים מהשרת
// //   private loadAllParks(): void {
// //     this.parksService.getParks().subscribe({
// //       next: (res) => {
// //         this.parksList = res ?? [];
// //         this.allParks = res ?? [];
// //       },
// //       error: (err) => {
// //         console.error('שגיאה בטעינת פארקים', err);
// //       }
// //     });
// //   }

// //   // חיפוש – אם ריק מחזיר את כל הפארקים
// //   onSearchChange(value: string): void {
// //     const term = value.trim();
// //     this.searchTerm = term;

// //     if (!term) {
// //       // אם התיבה ריקה – מחזירים את הרשימה המלאה
// //       this.parksList = this.allParks;
// //       return;
// //     }

// //     this.parksService.searchParks(term).subscribe({
// //       next: (res) => {
// //         this.parksList = res ?? [];
// //       },
// //       error: (err) => {
// //         console.error('שגיאה בחיפוש', err);
// //       }
// //     });
// //   }

// //   onSignOut(): void {
// //     this.authService.signOut().subscribe({
// //       next: () => this.router.navigate(['/sign-in']),
// //       error: () => alert('שגיאה בהתנתקות')
// //     });
// //   }

// //   showDetails(park: ParkDTO): void {
// //     if (!park?.id) return;
// //     this.router.navigate(['/park-details', park.id]);
// //   }

// //   goToRecommended(): void {
// //     this.router.navigate(['/recommended']);
// //   }

// //   goToFavorites(): void {
// //     this.router.navigate(['/favorites']); // אם הנתיב שלך שונה – תעדכני כאן
// //   }
// // }
// import { CommonModule } from '@angular/common';
// import { Component, OnInit } from '@angular/core';
// import { Router, RouterModule } from '@angular/router';
// import { FormsModule } from '@angular/forms';
// import ParkDTO from '../../models/dto/parkDTO.model';
// import { ParksService } from '../../services/parks.service';
// import { AuthService } from '../../services/auth.service';
// import { FavoritesService } from '../../services/favorites.service';

// @Component({
//   selector: 'app-parks-list',
//   standalone: true,
//   imports: [CommonModule, RouterModule, FormsModule],
//   templateUrl: './parks-list.component.html',
//   styleUrl: './parks-list.component.css'
// })
// export class ParksListComponent implements OnInit {

//   parksList: ParkDTO[] = [];
//   allParks: ParkDTO[] = [];
//   searchTerm: string = '';

//   constructor(
//     private router: Router,
//     private parksService: ParksService,
//     private authService: AuthService,
//     private favoritesService: FavoritesService
//   ) {}

//   ngOnInit(): void {
//     this.loadAllParks();
//   }

//   // טעינת כל הפארקים מהשרת
//   private loadAllParks(): void {
//     this.parksService.getParks().subscribe({
//       next: (res) => {
//         this.parksList = res ?? [];
//         this.allParks = res ?? [];
//       },
//       error: (err) => {
//         console.error('שגיאה בטעינת פארקים', err);
//       }
//     });
//   }

//   // חיפוש – אם ריק מחזיר את כל הפארקים
//   onSearchChange(value: string): void {
//     const term = value.trim();
//     this.searchTerm = term;

//     if (!term) {
//       this.parksList = this.allParks;
//       return;
//     }

//     this.parksService.searchParks(term).subscribe({
//       next: (res) => {
//         this.parksList = res ?? [];
//       },
//       error: (err) => {
//         console.error('שגיאה בחיפוש', err);
//       }
//     });
//   }

//   onSignOut(): void {
//     this.authService.signOut().subscribe({
//       next: () => this.router.navigate(['/sign-in']),
//       error: () => alert('שגיאה בהתנתקות')
//     });
//   }

//   showDetails(park: ParkDTO): void {
//     if (!park?.id) return;
//     this.router.navigate(['/park-details', park.id]);
//   }

//   // ⭐ מעבר למומלצים
//   goToRecommended(): void {
//     this.router.navigate(['/recommended']);
//   }

//   // 💚 מעבר למסך מועדפים
//   goToFavorites(): void {
//     this.router.navigate(['/favorites']);
//   }

//   // 💚 הוספת פארק למועדפים
//   addToFavorites(park: ParkDTO): void {
//     if (!park?.id) return;

//     this.favoritesService.addToFavorites(park.id).subscribe({
//       next: (msg) => {
//         console.log('Favorites:', msg);
//         alert('הפארק נוסף למועדפים 💚');
//       },
//       error: (err) => {
//         console.error('שגיאה בהוספה למועדפים', err);
//         alert('שגיאה בהוספה למועדפים');
//       }
//     });
//   }
// }
// import { CommonModule } from '@angular/common';
// import { Component, OnInit } from '@angular/core';
// import { Router, RouterModule } from '@angular/router';
// import { FormsModule } from '@angular/forms';
// import ParkDTO from '../../models/dto/parkDTO.model';
// import { ParksService } from '../../services/parks.service';
// import { AuthService } from '../../services/auth.service';
// import { FavoritesService } from '../../services/favorites.service';

// @Component({
//   selector: 'app-parks-list',
//   standalone: true,
//   imports: [CommonModule, RouterModule, FormsModule],
//   templateUrl: './parks-list.component.html',
//   styleUrl: './parks-list.component.css'
// })
// export class ParksListComponent implements OnInit {

//   parksList: ParkDTO[] = [];
//   allParks: ParkDTO[] = [];
//   searchTerm: string = '';

//   constructor(
//     private router: Router,
//     private parksService: ParksService,
//     private authService: AuthService,
//     private favoritesService: FavoritesService
//   ) {}

//   ngOnInit(): void {
//     this.loadAllParks();
//   }

//   private loadAllParks(): void {
//     this.parksService.getParks().subscribe({
//       next: (res) => {
//         this.parksList = res ?? [];
//         this.allParks = res ?? [];
//       },
//       error: (err) => {
//         console.error('שגיאה בטעינת פארקים', err);
//       }
//     });
//   }

//   onSearchChange(value: string): void {
//     const term = value.trim();
//     this.searchTerm = term;

//     if (!term) {
//       this.parksList = this.allParks;
//       return;
//     }

//     this.parksService.searchParks(term).subscribe({
//       next: (res) => {
//         this.parksList = res ?? [];
//       },
//       error: (err) => {
//         console.error('שגיאה בחיפוש', err);
//       }
//     });
//   }

//   onSignOut(): void {
//     this.authService.signOut().subscribe({
//       next: () => this.router.navigate(['/sign-in']),
//       error: () => alert('שגיאה בהתנתקות')
//     });
//   }

//   showDetails(park: ParkDTO): void {
//     if (!park?.id) return;
//     this.router.navigate(['/park-details', park.id]);
//   }

//   goToRecommended(): void {
//     this.router.navigate(['/recommended']);
//   }

//   goToFavorites(): void {
//     this.router.navigate(['/favorites']);
//   }

//   // 💚 הוספת פארק למועדפים
//   addToFavorites(park: ParkDTO): void {
//     if (!park?.id) return;

//     // בדיקה אם מחוברת
//     if (!this.authService.isLoggedIn()) {
//       alert('צריך להתחבר כדי להוסיף למועדפים');
//       this.router.navigate(['/sign-in']);
//       return;
//     }

//     this.favoritesService.addToFavorites(park.id).subscribe({
//       next: (msg) => {
//         console.log('נוסף למועדפים:', msg);
//         alert('הפארק נוסף למועדפים 💚');
//       },
//       error: (err) => {
//         console.error('שגיאה בהוספה למועדפים', err);
//         if (err.status === 401) {
//           alert('החיבור פג תוקף – תתחברי שוב');
//           this.router.navigate(['/sign-in']);
//         } else {
//           alert('שגיאה בהוספה למועדפים');
//         }
//       }
//     });
//   }
// }
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

import ParkDTO from '../../models/dto/parkDTO.model';
import { ParksService } from '../../services/parks.service';
import { AuthService } from '../../services/auth.service';
import { FavoritesService } from '../../services/favorites.service';

@Component({
  selector: 'app-parks-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './parks-list.component.html',
  styleUrl: './parks-list.component.css'
})
export class ParksListComponent implements OnInit {

  parksList: ParkDTO[] = [];
  allParks: ParkDTO[] = [];
  searchTerm: string = '';

  constructor(
    private router: Router,
    private parksService: ParksService,
    private authService: AuthService,
    private favoritesService: FavoritesService
  ) {}

  ngOnInit(): void {
    this.loadAllParks();
  }

  // טעינת כל הפארקים
  private loadAllParks(): void {
    this.parksService.getParks().subscribe({
      next: (res) => {
        this.parksList = res ?? [];
        this.allParks = res ?? [];
      },
      error: (err) => {
        console.error('שגיאה בטעינת פארקים', err);
      }
    });
  }

  // חיפוש – אם ריק מחזיר לרשימה המלאה
  onSearchChange(value: string): void {
    const term = value.trim();
    this.searchTerm = term;

    if (!term) {
      this.parksList = this.allParks;
      return;
    }

    this.parksService.searchParks(term).subscribe({
      next: (res) => {
        this.parksList = res ?? [];
      },
      error: (err) => {
        console.error('שגיאה בחיפוש', err);
      }
    });
  }

  // יציאה מהמערכת
  onSignOut(): void {
    this.authService.signOut().subscribe({
      next: () => this.router.navigate(['/sign-in']),
      error: () => alert('שגיאה בהתנתקות')
    });
  }

  // מעבר למסך פרטי פארק
  showDetails(park: ParkDTO): void {
    if (!park?.id) return;
    this.router.navigate(['/park-details', park.id]);
  }

  // מעבר למסך מומלצים
  goToRecommended(): void {
    this.router.navigate(['/recommended']);
  }

  // מעבר למסך מועדפים
  goToFavorites(): void {
    this.router.navigate(['/favorites']);
  }

  // הוספת פארק למועדפים
  addToFavorites(park: ParkDTO): void {
    if (!park?.id) return;

    this.favoritesService.addToFavorites(park.id).subscribe({
      next: () => {
        alert('הפארק נוסף למועדפים 💚');
      },
      error: (err) => {
        console.error('שגיאה בהוספה למועדפים', err);
        alert('שגיאה בהוספה למועדפים');
      }
    });
  }
}
