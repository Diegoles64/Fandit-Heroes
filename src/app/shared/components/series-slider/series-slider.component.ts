import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { MarvelService } from 'src/app/core/services/marvel.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-series-slider',
  templateUrl: './series-slider.component.html',
  styleUrls: ['./series-slider.component.scss']
})
export class SeriesSliderComponent implements OnInit {
  series: any[] = [];
  @ViewChild('sliderContainer', { static: false }) sliderContainer!: ElementRef;

  constructor(private marvelService: MarvelService, private router: Router) {}

  ngOnInit(): void {
    this.marvelService.getCharacters(50).subscribe((res: any) => {
      const characters = res.data.results.filter(
        (h: any) => !h.thumbnail.path.includes('image_not_available')
      );

      characters.slice(0, 10).forEach((char: { id: number }) => {
        this.marvelService.getCharacterSeries(char.id, 5).subscribe((seriesRes: any) => {
          const series = seriesRes.data?.results;
          if (series?.length) {
            this.series.push(...series.slice(0, 3));
          }
        });
      });
    });
  }

  getImage(series: any): string {
    return `${series.thumbnail.path}/portrait_uncanny.${series.thumbnail.extension}`;
  }

  goToSeries(series: any): void {
    this.router.navigate(['/series', series.id]);
  }
}
