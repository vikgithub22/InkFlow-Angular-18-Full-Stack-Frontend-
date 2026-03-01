import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnChanges,
  ElementRef,
  ViewChild,
  SimpleChanges,
  OnInit 
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { gsap } from 'gsap';

@Component({
  standalone: true,
  selector: 'app-sidebar',
  imports: [CommonModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnChanges, OnInit {

 

  @Input() collapsed = false;
  @Output() toggle = new EventEmitter<void>();

  UserName:string = '';
  @ViewChild('sidebar') sidebar!: ElementRef;

   ngOnInit(): void {
    this.UserName = JSON.parse(localStorage.getItem('inkflow_user') || '{}').name || 'User';
    console.log('UserName:', this.UserName);
  }

  

  ngOnChanges(changes: SimpleChanges) {
    if (changes['collapsed'] && this.sidebar) {
      gsap.to(this.sidebar.nativeElement, {
        width: this.collapsed ? 80 : 240,
        duration: 0.4,
        ease: 'power2.out'
      });
    }
  }

  toggleSidebar() {
    this.toggle.emit();
  }
}