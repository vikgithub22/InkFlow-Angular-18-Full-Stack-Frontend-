import { RouterOutlet } from '@angular/router';
import { AnimationService } from './core/services/animation.service';
import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <div #routeContainer class="route-container">
      <router-outlet></router-outlet>
    </div>
  `,
})
export class AppComponent implements AfterViewInit {

  @ViewChild('routeContainer') container!: ElementRef;

  constructor(private animationService: AnimationService) {}

  ngAfterViewInit() {
    this.animationService.pageTransition(this.container.nativeElement);
  }
}