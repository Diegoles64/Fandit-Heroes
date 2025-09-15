import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged, filter, switchMap } from 'rxjs/operators';
import { MarvelService } from 'src/app/core/services/marvel.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-search-bar',
  templateUrl: './search-bar.component.html',
  styleUrls: ['./search-bar.component.scss']
})
export class SearchBarComponent implements OnInit {
  searchControl = new FormControl('');
  options: any[] = [];
  loading = false;

  constructor(private marvelService: MarvelService, private router: Router) {}

  ngOnInit(): void {
    this.searchControl.valueChanges
      .pipe(
        debounceTime(300),
        filter((term): term is string => !!term && term.trim().length > 0),
        distinctUntilChanged(),
        switchMap((term: string) => {
          this.loading = true;
          return this.marvelService.searchCharacters(term.trim(), 10);
        })
      )
      .subscribe((res: any) => {
        this.options = res.data?.results || [];
        this.loading = false;
      });
  }

  goToHero(hero: any) {
    this.searchControl.setValue('');
    this.router.navigate(['/hero', hero.id]);
  }

  getImage(hero: any): string {
    return `${hero.thumbnail.path}/standard_small.${hero.thumbnail.extension}`;
  }
}
