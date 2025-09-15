import { Component, OnInit } from '@angular/core';
import { MarvelService } from 'src/app/core/services/marvel.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-heroes-list',
  templateUrl: './heroes-list.component.html',
  styleUrls: ['./heroes-list.component.scss']
})
export class HeroesListComponent implements OnInit {
  heroes: any[] = [];
  loading = true;

  constructor(private marvelService: MarvelService, private router: Router) {}

  ngOnInit(): void {
  this.marvelService.getCharacters(54).subscribe((res: any) => {
    this.heroes = res.data.results.filter(
      (h: any) => !h.thumbnail.path.includes('image_not_available')
    );
    this.loading = false;
  });
}

  goToHero(hero: any) {
    this.router.navigate(['/hero', hero.id]);
  }

  getImage(hero: any): string {
    return `${hero.thumbnail.path}/standard_fantastic.${hero.thumbnail.extension}`;
  }
}
