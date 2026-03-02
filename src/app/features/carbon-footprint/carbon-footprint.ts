import {Component, OnDestroy, OnInit} from '@angular/core';
import {CarbonFootprintForm} from './carbon-footprint-form/carbon-footprint-form';
import {CarbonFootprintResult} from './carbon-footprint-result/carbon-footprint-result';

@Component({
  selector: 'app-carbon-footprint',
  imports: [
    CarbonFootprintForm,
    CarbonFootprintResult
  ],
  templateUrl: './carbon-footprint.html',
  styleUrl: './carbon-footprint.css',
})
export class CarbonFootprint implements OnInit, OnDestroy {
  ngOnInit() {
  console.log("On init")
  }

  ngOnDestroy() {
  console.log("On destroy")
  }

}
