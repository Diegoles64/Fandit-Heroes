import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MarvelService {
  private base = environment.marvelBaseUrl;

  constructor(private http: HttpClient) {}

  getCharacters(limit: number = 50, offset: number = 0) {
    const params = new HttpParams()
      .set('limit', limit.toString())
      .set('offset', offset.toString())
      .set('orderBy', 'name');

    return this.http.get(`${this.base}/characters`, { params });
  }

  getCharacterSeries(id: number, limit = 3) {
  const params = new HttpParams()
    .set('limit', limit.toString())
    .set('orderBy', '-modified');

  return this.http.get(`${this.base}/characters/${id}/series`, { params });
}



  getCharacterById(id: number) {
    return this.http.get(`${this.base}/characters/${id}`);
  }

  getSeriesById(id: number) {
  return this.http.get(`${this.base}/series/${id}`);
}

getSeriesCharacters(seriesId: number, limit = 3) {
  const params = new HttpParams().set('limit', limit.toString());
  return this.http.get(`${this.base}/series/${seriesId}/characters`, { params });
}

getSeries(limit: number = 20, offset: number = 0) {
  const params = new HttpParams()
    .set('limit', limit.toString())
    .set('offset', offset.toString())
    .set('orderBy', 'title');

  return this.http.get(`${this.base}/series`, { params });
}



  searchCharacters(term: string, limit = 10) {
    const params = new HttpParams()
      .set('nameStartsWith', term)
      .set('limit', limit.toString());

    return this.http.get(`${this.base}/characters`, { params });
  }
}
