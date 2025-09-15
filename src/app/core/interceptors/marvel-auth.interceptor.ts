import { Injectable } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { Md5 } from 'ts-md5';
import { environment } from 'src/environments/environment';

@Injectable()
export class MarvelAuthInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    
    if (!req.url.startsWith(environment.marvelBaseUrl)) {
      return next.handle(req);
    }

    const ts = Date.now().toString();
    const hash = Md5.hashStr(ts + environment.marvelPrivateKey + environment.marvelPublicKey);

    const authReq = req.clone({
      setParams: {
        ts,
        apikey: environment.marvelPublicKey,
        hash: String(hash)
      }
    });

    return next.handle(authReq);
  }
}
