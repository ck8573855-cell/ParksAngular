// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { Router, RouterModule } from '@angular/router';
// import { ParksService } from '../../services/parks.service';
// import ParkDTO from '../../models/dto/parkDTO.model';

// @Component({
//   selector: 'app-recommended-parks',
//   standalone: true,                      // 👈 חשוב!!
//   imports: [CommonModule, RouterModule], // 👈 בשביל *ngIf, *ngFor, routerLink
//   templateUrl: './recommended-parks.component.html',
//   styleUrl: './recommended-parks.component.css'
// })
// export class RecommendedParksComponent implements OnInit {

//   parks: ParkDTO[] = [];
//   isLoading = false;
//   errorMsg = '';

//   constructor(
//     private parksService: ParksService,
//     private router: Router
//   ) {}

//   ngOnInit(): void {
//     this.loadRecommended();
//   }

//   loadRecommended(): void {
//     this.isLoading = true;
//     this.errorMsg = '';

//     this.parksService.getRecommendedParks().subscribe({
//       next: (res) => {
//         this.parks = res;
//         this.isLoading = false;
//       },
//       error: (err) => {
//         console.error(err);
//         this.errorMsg = 'קרתה שגיאה בטעינת המומלצים';
//         this.isLoading = false;
//       }
//     });
//   }

//   goToDetails(id: number) {
//     this.router.navigate(['/park-details', id]);
//   }
// }
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import ParkDTO from '../../models/dto/parkDTO.model';
import { ParksService } from '../../services/parks.service';

@Component({
  selector: 'app-recommended-parks',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './recommended-parks.component.html',
  styleUrl: './recommended-parks.component.css'
})
export class RecommendedParksComponent implements OnInit {

  parks: ParkDTO[] = [];

  constructor(private parksService: ParksService) {}

  ngOnInit(): void {
    this.parksService.getRecommendedParks().subscribe({
      next: (res) => this.parks = res ?? [],
      error: (err) => console.error('שגיאה בטעינת מומלצים', err)
    });
  }
}
