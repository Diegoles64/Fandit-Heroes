import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MarvelService } from 'src/app/core/services/marvel.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-series-detail',
  templateUrl: './series-detail.component.html',
  styleUrls: ['./series-detail.component.scss']
})
export class SeriesDetailComponent implements OnInit {
  series: any;
  characters: any[] = [];
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private marvelService: MarvelService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loading = true;
      this.marvelService.getSeriesById(+id).subscribe((res: any) => {
        this.series = res.data.results[0];

        this.marvelService.getSeriesCharacters(+id, 3).subscribe((res: any) => {
          this.characters = res.data.results;
          this.loading = false;
        });
      });
    }
  }

  goToHero(character: any): void {
    this.router.navigate(['/hero', character.id]);
  }

  getSeriesImage(): string {
    return `${this.series.thumbnail.path}/landscape_incredible.${this.series.thumbnail.extension}`;
  }

  getCharacterImage(c: any): string {
    return `${c.thumbnail.path}/standard_medium.${c.thumbnail.extension}`;
  }
}
