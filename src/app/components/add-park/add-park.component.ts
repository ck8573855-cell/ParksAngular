import { Component, ElementRef, ViewChild } from '@angular/core';
import Park from '../../models/park.model';
import Users from '../../models/user.model';
import Cities from '../../models/cities.model';
import { ParksService } from '../../services/parks.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CitiesService } from '../../services/cities.service';

@Component({
  selector: 'app-add-park',
  imports: [FormsModule],
  templateUrl: './add-park.component.html',
  styleUrl: './add-park.component.css'
})
export class AddParkComponent {

  public selectedFile: File | null = null;

  public citiesList!: Cities[]

  public newPark: Park = {
    name: "",
    desc: "",
    address: "",
    uploadDate: new Date(),
    id: 0,
    picturePath: '',
    user: new Users,
    city: { id: 0, name: "" }
  }

  public newCity: Cities = {
    id: 0,
    name: ""
  }

  constructor(public _parksService: ParksService, private router: Router, private _citiesService: CitiesService) { }

  onFileSelected(event: any) {
    if (event.target.files.length > 0) {
      this.selectedFile = event.target.files[0];
    }
  }


  ngOnInit(): void {
    this._citiesService.getCities().subscribe({
      next: (res) => {
        this.citiesList = res
      },
      error: (err) => {
        console.log(err)
      }
    })
  }




  addPark() {

    const parkDataToSend = {
      name: this.newPark.name,
      desc: this.newPark.desc,
      address: this.newPark.address,
      uploadDate: new Date().toISOString().split('T')[0],
      city: {
        id: this.newPark.city.id
      }

    };


    const fd = new FormData();



    if (this.selectedFile) {

      fd.append('image', this.selectedFile, this.selectedFile.name);
      const parkJson = JSON.stringify(parkDataToSend);
      const parkBlob = new Blob([parkJson], { type: 'application/json' });

      fd.append('Park', parkBlob);


      this._parksService.uploadPark(fd).subscribe({
        next: (res) => {
          console.log(res);
          this.router.navigate(['/parks-list']);
        },
        error: (err) => {
          console.error(err);
        }
      });
    }

  }

  addCity() {
  //  const cityToSend: Partial<Cities> = {
  //  name: this.newCity.name
  // };
    this._citiesService.addCity(this.newCity).subscribe({
      next: (res) => {
        console.log(res)
      },
      error: (err) => {
        console.log(err)
      }
    })
  }
}
