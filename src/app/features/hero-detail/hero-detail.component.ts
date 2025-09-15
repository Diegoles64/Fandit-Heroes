import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MarvelService } from 'src/app/core/services/marvel.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-hero-detail',
  templateUrl: './hero-detail.component.html',
  styleUrls: ['./hero-detail.component.scss']
})
export class HeroDetailComponent implements OnInit {
  hero: any;
  series: any[] = [];
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private marvelService: MarvelService,
    private router: Router
  ) {}

  ngOnInit(): void {
  this.route.params.subscribe(params => {
    const heroId = +params['id'];
    if (heroId) {
      this.loading = true;

      this.marvelService.getCharacterById(heroId).subscribe((res: any) => {
        this.hero = res.data.results[0];

        this.marvelService.getCharacterSeries(heroId, 3).subscribe((seriesRes: any) => {
          this.series = seriesRes.data.results;
          this.loading = false;

          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      });
    }
  });
}

  goToSeries(series: any): void {
    this.router.navigate(['/series', series.id]);
  }

  getHeroImage(): string {
    return `${this.hero.thumbnail.path}/standard_fantastic.${this.hero.thumbnail.extension}`;
  }

  getSeriesImage(s: any): string {
    return `${s.thumbnail.path}/landscape_incredible.${s.thumbnail.extension}`;
  }
}
