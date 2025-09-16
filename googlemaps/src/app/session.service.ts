import { Injectable, NgZone } from '@angular/core';
import { fromEvent, merge, timer } from 'rxjs';
import { switchMapTo, tap } from 'rxjs/operators';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class SessionService {
  private idleTime = 5 * 60 * 1000; // 5 minutes in ms

  constructor(private router: Router, private ngZone: NgZone) {
    this.monitor();
  }

  monitor() {
    this.ngZone.runOutsideAngular(() => {
      const activityEvents$ = merge(
        fromEvent(document, 'mousemove'),
        fromEvent(document, 'keydown'),
        fromEvent(document, 'click')
      );

      activityEvents$
        .pipe(
          switchMapTo(
            timer(this.idleTime).pipe(
              tap(() => {
                this.ngZone.run(() => this.logout());
              })
            )
          )
        )
        .subscribe();
    });
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}