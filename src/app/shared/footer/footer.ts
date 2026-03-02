import {Component, OnInit} from '@angular/core';
import {DatePipe} from '@angular/common';

@Component({
  selector: 'app-footer',
  imports: [
    DatePipe
  ],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer implements OnInit {
  public author!: string;
  public createdAt!: Date;

ngOnInit() {
  this.author = "Kim"
  this.createdAt = new Date();
}

}
