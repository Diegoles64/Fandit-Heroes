import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HeroesListComponent } from './features/heroes-list/heroes-list.component';
import { HeroDetailComponent } from './features/hero-detail/hero-detail.component';
import { SeriesDetailComponent } from './features/series-detail/series-detail.component';

const routes: Routes = [
  { path: '', redirectTo: 'heroes', pathMatch: 'full' },
  { path: 'heroes', component: HeroesListComponent },
  { path: 'hero/:id', component: HeroDetailComponent },
  { path: 'series/:id', component: SeriesDetailComponent },
  { path: '**', redirectTo: 'heroes' } 
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
