import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { NgModule } from '@angular/core';

@NgModule({
  imports: [
    BrowserModule,
    HttpClientModule, // Required for the API calls
    FormsModule       // Required for [(ngModel)]
  ],
  // ...
})
export class AppModule { }