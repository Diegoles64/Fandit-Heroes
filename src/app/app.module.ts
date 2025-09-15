import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { HeroesListComponent } from './features/heroes-list/heroes-list.component';
import { SeriesDetailComponent } from './features/series-detail/series-detail.component';
import { SeriesSliderComponent } from './shared/components/series-slider/series-slider.component';
import { HeroDetailComponent } from './features/hero-detail/hero-detail.component';
import { MatToolbarModule } from '@angular/material/toolbar';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { MarvelAuthInterceptor } from './core/interceptors/marvel-auth.interceptor';
import { HttpClientModule } from '@angular/common/http';
import { SearchBarComponent } from './shared/components/search-bar/search-bar.component';
import { ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatCard, MatCardModule } from '@angular/material/card';




@NgModule({
  declarations: [
    AppComponent,
    HeroesListComponent,
    SeriesDetailComponent,
    SeriesSliderComponent,
    HeroDetailComponent,
    SearchBarComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    NoopAnimationsModule,
    HttpClientModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatAutocompleteModule,
    MatProgressSpinnerModule,
    MatCardModule,
    MatToolbarModule

  ],
  providers: [
  {
    provide: HTTP_INTERCEPTORS,
    useClass: MarvelAuthInterceptor,
    multi: true
  }
],
  bootstrap: [AppComponent]
})
export class AppModule { }
