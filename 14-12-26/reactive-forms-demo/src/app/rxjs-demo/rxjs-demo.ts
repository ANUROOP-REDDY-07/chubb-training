import { Component } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-rxjs-demo',
  imports: [],
  templateUrl: './rxjs-demo.html',
  styleUrl: './rxjs-demo.css'
})
export class RxjsDemo {

  startObservable() {

    let observable = new Observable<number>(subscriber => {

      subscriber.next(10);
      subscriber.next(20);
      subscriber.next(30);
      subscriber.next(40);

      subscriber.complete();

    });

    observable.subscribe(value => { // Youtube Subscribe Button
      console.log(value);
    });

  }

}