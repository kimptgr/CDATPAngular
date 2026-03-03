import {Component, Input, OnDestroy, OnInit} from '@angular/core';
import {CarbonFootprintForm} from './carbon-footprint-form/carbon-footprint-form';
import {CarbonFootprintResult} from './carbon-footprint-result/carbon-footprint-result';
import {DecimalPipe} from '@angular/common';
import {CarbonFootprintCompute, TravelModel} from './service/carbon-footprint-compute';

@Component({
  selector: 'app-carbon-footprint',
  imports: [
    CarbonFootprintForm,
    CarbonFootprintResult,
    DecimalPipe
  ],
  templateUrl: './carbon-footprint.html',
  styleUrl: './carbon-footprint.css',
})
export class CarbonFootprint {

  public readonly CONSUMPTION_MAX = 7;
  public readonly CONSUMPTION_MIN = 4;
  public readonly DISTANCE_HIGH = 500;
  public readonly DISTANCE_LOW = 100;

  public distance: number
  public optionalDistance: number
  public consumptionPer100: number
  public quantityCO2Total: number
  public travels!: TravelModel[]

  constructor(private carbonFootprintComputeService: CarbonFootprintCompute) {
    this.distance = 0;
    this.optionalDistance = 0;
    this.consumptionPer100 = 0;
    this.quantityCO2Total = 0;
    this.refreshValues()
  }

  private refreshValues(): void {
    this.travels = this.carbonFootprintComputeService.getTravels();
    ({
      totalDistance: this.distance,
      consumptionPer100: this.consumptionPer100,
      quantityCO2Total: this.quantityCO2Total } = this.carbonFootprintComputeService.getResumeVoyages(this.optionalDistance));

  }

  public add100km() {
    this.optionalDistance += 100;
    this.refreshValues();
  }

  public addTravel() {
    this.carbonFootprintComputeService.addTravel()
    this.refreshValues();
  }

}
