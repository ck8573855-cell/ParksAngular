// // import { Component, OnInit } from '@angular/core';
// // import {
// //   FormBuilder,
// //   FormControl,
// //   FormGroup,
// //   ReactiveFormsModule,
// //   Validators,
// // } from '@angular/forms';
// // import { ActivatedRoute, Router, RouterModule } from '@angular/router';
// // import { ParksService } from '../../services/parks.service';
// // import { ParkDesignService } from '../../services/park-design.service';
// // import Cities from '../../models/cities.model';
// // import { HttpClient } from '@angular/common/http';
// // import Park from '../../models/park.model';
// // import { FeaturesService } from '../../services/features.service';
// // import Feature from '../../models/feature.model';
// // import ParkDesignDTO from '../../models/dto/parkDesignDTO.model';
// // import ParkDTO from '../../models/dto/parkDTO.model';
// // import { AddReportComponent } from '../add-report/add-report.component';   // ← תוסיף את זה!
// // import { ReportsListComponent } from '../reports-list/reports-list.component';
// // import WeatherDTO from '../../models/dto/weatherDTO.model';
// // import { WeatherService } from '../../services/weather.service';

// // @Component({
// //   selector: 'app-park-details',
// //   imports: [ReactiveFormsModule, RouterModule, AddReportComponent, ReportsListComponent],
// //   templateUrl: './park-details.component.html',
// //   styleUrl: './park-details.component.css',
// // })
// // export class ParkDetailsComponent implements OnInit {
// //   park: any;
// //   showAddReport = false;

// //   public parkToShow!: ParkDTO;

// //   public features: Feature[] = [];

// //   public designs: ParkDesignDTO[] = [];

// //   public featureForms: { [featureId: number]: FormGroup } = {};

// //   constructor(
// //     private router: Router,
// //     private route: ActivatedRoute,
// //     private _parksService: ParksService,
// //     private _featuresService: FeaturesService,
// //     private _parkDesignService: ParkDesignService,
// //     private fb: FormBuilder,
// //     private http: HttpClient
// //   ) {}

// //   ngOnInit() {
// //     console.log('🟢 ngOnInit started');

// //     this.route.params.subscribe((params) => {
// //       const parkId = params['id'];
// //       console.log('🟢 parkId:', parkId);

// //       this._featuresService.getFeatures().subscribe({
// //         next: (features) => {
// //           console.log('✅ Features loaded:', features);
// //           this.features = features;

// //           this._parksService.getParkById(parkId).subscribe({
// //             next: (parkRes) => {
// //               this.parkToShow = parkRes;
// //               console.log('✅ Park loaded:', parkRes);

// //               this._parkDesignService
// //                 .getLatestDesignsForPark(parkId)
// //                 .subscribe({
// //                   next: (designs) => {
// //                     console.log('✅ Designs loaded:', features);
// //                     this.designs = designs;

// //                     const designMap = new Map<number, ParkDesignDTO>();

// //                     designs.forEach((d) => {
// //                       if (d.feature?.id) {
// //                         designMap.set(d.feature.id, d);
// //                       }
// //                     });

// //                     this.features.forEach((feature) => {
// //                       const latestDesign = designMap.get(feature.id);
// //                       console.log(
// //                         '📝 Creating form for feature:',
// //                         feature.name
// //                       );
// //                       this.featureForms[feature.id] = this.fb.group({
// //                         ratingsBreakdown: [
// //                           latestDesign?.ratingsBreakdown || '',
// //                         ],
// //                         remark: [latestDesign?.remark || ''],
// //                         park: [parkRes],
// //                         feature: [feature],
// //                       });
// //                     });
// //                   },
// //                   error: (err) => {
// //                     console.error('❌ ParkDesign error:', err);
// //                   },
// //                 });

// //               console.log(
// //                 '📋 All forms created:',
// //                 Object.keys(this.featureForms)
// //               );
// //               console.log('🔵 Calling loadLatestRatingsForPark');
// //             },
// //             error: (err) => {
// //               console.error('❌ Park error:', err);
// //             },
// //           });
// //         },
// //         error: (err) => {
// //           console.error('❌ Features error:', err);
// //         },
// //       });
// //     });
// //   }

// //   hasAnyChanges(): boolean {
// //     return this.features.some((feature) => {
// //       const form = this.featureForms[feature.id];
// //       return form && (form.dirty || form.touched);
// //     });
// //   }

// //   // שמירה של כל הטפסים שהשתנו
// //   saveAllChanges() {
// //     const savesInProgress: any[] = [];

// //     this.features.forEach((feature) => {
// //       const form = this.featureForms[feature.id];

// //       // שמור רק אם יש שינוי כלשהו בטופס
// //       if (form.dirty) {
// //         const dataToSave = {
// //           ...form.value,
// //           feature: { id: feature.id, name: feature.name },
// //           updateDate: new Date(),
// //         };

// //         savesInProgress.push(
// //           this._parkDesignService.addParkDesign(dataToSave).toPromise()
// //         );
// //       }
// //     });

// //     // אם יש שמירות – נחכה שכולם יסתיימו
// //     if (savesInProgress.length > 0) {
// //       Promise.all(savesInProgress)
// //         .then(() => {})
// //         .catch((err) => {
// //           console.error(err);
// //         });
// //     }
// //   }
// // }
// import { Component, OnInit } from '@angular/core';
// import {
//   FormBuilder,
//   FormGroup,
//   ReactiveFormsModule,
// } from '@angular/forms';
// import { ActivatedRoute, Router, RouterModule } from '@angular/router';
// import { HttpClient } from '@angular/common/http';

// import { ParksService } from '../../services/parks.service';
// import { ParkDesignService } from '../../services/park-design.service';
// import { FeaturesService } from '../../services/features.service';

// import Feature from '../../models/feature.model';
// import ParkDesignDTO from '../../models/dto/parkDesignDTO.model';
// import ParkDTO from '../../models/dto/parkDTO.model';

// import { AddReportComponent } from '../add-report/add-report.component';
// import { ReportsListComponent } from '../reports-list/reports-list.component';

// import WeatherDTO from '../../models/dto/weatherDTO.model';
// import { WeatherService } from '../../services/weather.service';

// @Component({
//   selector: 'app-park-details',
//   imports: [
//     ReactiveFormsModule,
//     RouterModule,
//     AddReportComponent,
//     ReportsListComponent
//   ],
//   templateUrl: './park-details.component.html',
//   styleUrl: './park-details.component.css',
// })
// export class ParkDetailsComponent implements OnInit {
//   park: any;
//   showAddReport = false;

//   public parkToShow!: ParkDTO;

//   public features: Feature[] = [];

//   public designs: ParkDesignDTO[] = [];

//   public featureForms: { [featureId: number]: FormGroup } = {};

//   // 🌤️ שדות למזג אוויר
//   weather?: WeatherDTO;
//   isLoadingWeather = false;
//   weatherError?: string;

//   constructor(
//     private router: Router,
//     private route: ActivatedRoute,
//     private _parksService: ParksService,
//     private _featuresService: FeaturesService,
//     private _parkDesignService: ParkDesignService,
//     private fb: FormBuilder,
//     private http: HttpClient,
//     private weatherService: WeatherService   // 👈 חדש
//   ) {}

//   ngOnInit() {
//     console.log('🟢 ngOnInit started');

//     this.route.params.subscribe((params) => {
//       const parkId = params['id'];
//       console.log('🟢 parkId:', parkId);

//       this._featuresService.getFeatures().subscribe({
//         next: (features) => {
//           console.log('✅ Features loaded:', features);
//           this.features = features;

//           this._parksService.getParkById(parkId).subscribe({
//             next: (parkRes) => {
//               this.parkToShow = parkRes;
//               console.log('✅ Park loaded:', parkRes);

//               // 🌤️ טוענים מזג אוויר לפי ה־ID של הפארק
//               this.loadWeather(Number(parkId));

//               this._parkDesignService
//                 .getLatestDesignsForPark(parkId)
//                 .subscribe({
//                   next: (designs) => {
//                     console.log('✅ Designs loaded:', designs);
//                     this.designs = designs;

//                     const designMap = new Map<number, ParkDesignDTO>();

//                     designs.forEach((d) => {
//                       if (d.feature?.id) {
//                         designMap.set(d.feature.id, d);
//                       }
//                     });

//                     this.features.forEach((feature) => {
//                       const latestDesign = designMap.get(feature.id);
//                       console.log(
//                         '📝 Creating form for feature:',
//                         feature.name
//                       );
//                       this.featureForms[feature.id] = this.fb.group({
//                         ratingsBreakdown: [
//                           latestDesign?.ratingsBreakdown || '',
//                         ],
//                         remark: [latestDesign?.remark || ''],
//                         park: [parkRes],
//                         feature: [feature],
//                       });
//                     });
//                   },
//                   error: (err) => {
//                     console.error('❌ ParkDesign error:', err);
//                   },
//                 });

//               console.log(
//                 '📋 All forms created:',
//                 Object.keys(this.featureForms)
//               );
//             },
//             error: (err) => {
//               console.error('❌ Park error:', err);
//             },
//           });
//         },
//         error: (err) => {
//           console.error('❌ Features error:', err);
//         },
//       });
//     });
//   }

//   // 🌤️ לטעינת מזג אוויר מהשרת
//   private loadWeather(parkId: number): void {
//     console.log('🌤️ Loading weather for park', parkId);
//     this.isLoadingWeather = true;
//     this.weatherError = undefined;

//     this.weatherService.getWeatherForPark(parkId).subscribe({
//       next: (dto) => {
//         console.log('✅ Weather loaded:', dto);
//         this.weather = dto;
//         this.isLoadingWeather = false;
//       },
//       error: (err) => {
//         console.error('❌ Weather error:', err);
//         this.weatherError = 'לא הצלחתי לטעון מזג אוויר כרגע';
//         this.isLoadingWeather = false;
//       }
//     });
//   }

//   hasAnyChanges(): boolean {
//     return this.features.some((feature) => {
//       const form = this.featureForms[feature.id];
//       return form && (form.dirty || form.touched);
//     });
//   }

//   // שמירה של כל הטפסים שהשתנו
//   saveAllChanges() {
//     const savesInProgress: any[] = [];

//     this.features.forEach((feature) => {
//       const form = this.featureForms[feature.id];

//       // שמור רק אם יש שינוי כלשהו בטופס
//       if (form.dirty) {
//         const dataToSave = {
//           ...form.value,
//           feature: { id: feature.id, name: feature.name },
//           updateDate: new Date(),
//         };

//         savesInProgress.push(
//           this._parkDesignService.addParkDesign(dataToSave).toPromise()
//         );
//       }
//     });

//     // אם יש שמירות – נחכה שכולם יסתיימו
//     if (savesInProgress.length > 0) {
//       Promise.all(savesInProgress)
//         .then(() => {})
//         .catch((err) => {
//           console.error(err);
//         });
//     }
//   }
// }
import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
} from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

import { ParksService } from '../../services/parks.service';
import { ParkDesignService } from '../../services/park-design.service';
import { FeaturesService } from '../../services/features.service';

import Feature from '../../models/feature.model';
import ParkDesignDTO from '../../models/dto/parkDesignDTO.model';
import ParkDTO from '../../models/dto/parkDTO.model';

import { AddReportComponent } from '../add-report/add-report.component';
import { ReportsListComponent } from '../reports-list/reports-list.component';

import WeatherDTO from '../../models/dto/weatherDTO.model';
import { WeatherService } from '../../services/weather.service';

@Component({
  selector: 'app-park-details',
  imports: [
    ReactiveFormsModule,
    RouterModule,
    AddReportComponent,
    ReportsListComponent,
  ],
  templateUrl: './park-details.component.html',
  styleUrl: './park-details.component.css',
})
export class ParkDetailsComponent implements OnInit {
  park: any;
  showAddReport = false;

  public parkToShow!: ParkDTO;

  public features: Feature[] = [];

  public designs: ParkDesignDTO[] = [];

  public featureForms: { [featureId: number]: FormGroup } = {};

  // 🌤️ שדות למזג אוויר
  weather?: WeatherDTO;
  isLoadingWeather = false;
  weatherError?: string;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private _parksService: ParksService,
    private _featuresService: FeaturesService,
    private _parkDesignService: ParkDesignService,
    private fb: FormBuilder,
    private weatherService: WeatherService
  ) {}

  ngOnInit() {
    console.log('🟢 ngOnInit started');

    this.route.params.subscribe((params) => {
      const parkId = params['id'];
      console.log('🟢 parkId:', parkId);

      this._featuresService.getFeatures().subscribe({
        next: (features) => {
          console.log('✅ Features loaded:', features);
          this.features = features;

          this._parksService.getParkById(parkId).subscribe({
            next: (parkRes) => {
              this.parkToShow = parkRes;
              console.log('✅ Park loaded:', parkRes);

              // 🌤️ נטען מזג אוויר רק אם יש קואורדינטות לפארק
              if (
                this.parkToShow.latitude != null &&
                this.parkToShow.longitude != null
              ) {
                this.loadWeather(Number(parkId));
              } else {
                console.warn(
                  '⚠️ אין קואורדינטות לפארק, מדלגים על טעינת מזג אוויר'
                );
                this.isLoadingWeather = false;
                this.weatherError =
                  'לפארק הזה אין מיקום מוגדר ולכן אי אפשר להציג מזג אוויר';
              }

              this._parkDesignService
                .getLatestDesignsForPark(parkId)
                .subscribe({
                  next: (designs) => {
                    console.log('✅ Designs loaded:', designs);
                    this.designs = designs;

                    const designMap = new Map<number, ParkDesignDTO>();

                    designs.forEach((d) => {
                      if (d.feature?.id) {
                        designMap.set(d.feature.id, d);
                      }
                    });

                    this.features.forEach((feature) => {
                      const latestDesign = designMap.get(feature.id);
                      console.log(
                        '📝 Creating form for feature:',
                        feature.name
                      );
                      this.featureForms[feature.id] = this.fb.group({
                        ratingsBreakdown: [
                          latestDesign?.ratingsBreakdown || '',
                        ],
                        remark: [latestDesign?.remark || ''],
                        park: [parkRes],
                        feature: [feature],
                      });
                    });
                  },
                  error: (err) => {
                    console.error('❌ ParkDesign error:', err);
                  },
                });

              console.log(
                '📋 All forms created:',
                Object.keys(this.featureForms)
              );
            },
            error: (err) => {
              console.error('❌ Park error:', err);
            },
          });
        },
        error: (err) => {
          console.error('❌ Features error:', err);
        },
      });
    });
  }

  // 🌤️ לטעינת מזג אוויר מהשרת
  private loadWeather(parkId: number): void {
    console.log('🌤️ Loading weather for park', parkId);
    this.isLoadingWeather = true;
    this.weatherError = undefined;

    this.weatherService.getWeatherForPark(parkId).subscribe({
      next: (dto) => {
        console.log('✅ Weather loaded:', dto);
        this.weather = dto;
        this.isLoadingWeather = false;
      },
      error: (err) => {
        console.error('❌ Weather error:', err);
        this.weatherError = 'לא הצלחתי לטעון מזג אוויר כרגע';
        this.isLoadingWeather = false;
      },
    });
  }

  hasAnyChanges(): boolean {
    return this.features.some((feature) => {
      const form = this.featureForms[feature.id];
      return form && (form.dirty || form.touched);
    });
  }

  // שמירה של כל הטפסים שהשתנו
  saveAllChanges() {
    const savesInProgress: any[] = [];

    this.features.forEach((feature) => {
      const form = this.featureForms[feature.id];

      // שמור רק אם יש שינוי כלשהו בטופס
      if (form.dirty) {
        const dataToSave = {
          ...form.value,
          feature: { id: feature.id, name: feature.name },
          updateDate: new Date(),
        };

        savesInProgress.push(
          this._parkDesignService.addParkDesign(dataToSave).toPromise()
        );
      }
    });

    // אם יש שמירות – נחכה שכולם יסתיימו
    if (savesInProgress.length > 0) {
      Promise.all(savesInProgress)
        .then(() => {})
        .catch((err) => {
          console.error(err);
        });
    }
  }
}
