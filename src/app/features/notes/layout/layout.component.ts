import { Component, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { gsap } from 'gsap';
import { SidebarComponent } from '../../../shared/components/sidebar/sidebar.component';
import { TopbarComponent } from '../../../shared/components/topbar/topbar.component';

@Component({
  standalone: true,
  selector: 'app-layout',
  imports: [RouterOutlet, SidebarComponent , TopbarComponent],
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss']
})
export class LayoutComponent implements AfterViewInit {

  collapsed = false;

  @ViewChild('content') content!: ElementRef;

  toggleSidebar() {
    this.collapsed = !this.collapsed;
  }

  ngAfterViewInit() {
    gsap.from(this.content.nativeElement, {
      opacity: 0,
      y: 20,
      duration: 0.6,
      ease: 'power2.out'
    });
  }
}