// import { Component } from '@angular/core';
// import { Observable } from 'rxjs';

// @Component({
//   selector: 'app-demo',
//   templateUrl: './demo.html',
//   styleUrl: './demo.css',
// })
// export class RxjsDemo {
//   startObservable() {
//     const observable = new Observable<number>((subscriber) => {
//       // setTimeout has TWO parameters:
//       // first is the callback function and second is the time in milliseconds
//       setTimeout(() => {
//         subscriber.next(10);
//       }, 1000);

//       setTimeout(() => {
//         subscriber.next(20);
//       }, 2000);

//       setTimeout(() => {
//         subscriber.next(30);
//       }, 3000);

//       setTimeout(() => {
//         subscriber.next(40);
//         subscriber.complete();
//       }, 4000);
//     });

//     observable.subscribe({
//       next: (value) => {
//         console.log('Received:', value);
//       },
//       error: (err) => {
//         console.error('Error:', err);
//       },
//       complete: () => {
//         console.log('Execution completed');
//       },
//     });
//   }
// }


// import { Component } from '@angular/core';
// import { Observable } from 'rxjs';

// @Component({
//   selector: 'app-demo',
//   imports: [],
//   templateUrl: './demo.html',
//   styleUrl: './demo.css'
// })
// export class RxjsDemo {

//   startObservable() {

//   let observable = new Observable<number>(subscriber => {

//     subscriber.next(1500);
//     subscriber.next(1550);
//     subscriber.next(1480);

//     subscriber.error('Connection to server lost');

//   });

//   observable.subscribe({

//     next: price => {
//       console.log('Current stock price:', price);
//     },

//     error: err => {
//       console.log('Connection failed:', err);
//     },

//     complete: () => {
//       console.log('Market closed');
//     }

//   });

// }

// }

import { Component, OnDestroy } from '@angular/core';
import { Observable, Subscription } from 'rxjs';

@Component({
  selector: 'app-demo',
  imports: [],
  templateUrl: './demo.html',
  styleUrl: './demo.css',
})

export class Demo {
  subscription?: Subscription;

  startObservable() {
    this.stopObservable();

    const observable = new Observable<number>((subscriber) => {
      const timer = setInterval(() => {
        const temperature = Math.floor(Math.random() * 15) + 20;
        subscriber.next(temperature);
      }, 1000);

      return () => {
        clearInterval(timer);
        console.log('Sensor stopped');
      };
    });

    this.subscription = observable.subscribe({
      next: (temperature) => {
        console.log('Temperature:', temperature);
      },
      error: (err) => {
        console.error('Error:', err);
      },
      complete: () => {
        console.log('Completed');
      },
    });
  }

  stopObservable() {
    if (this.subscription) {
      this.subscription.unsubscribe();
      this.subscription = undefined;
    }
  }

}
