import {
  Component,
  Output,
  EventEmitter,
  Input,
  ViewChild,
  ElementRef,
  AfterViewInit
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { gsap } from 'gsap';
import { Note } from '../../models/note.model';
import { Dialog } from 'primeng/dialog';


@Component({
  standalone: true,
  selector: 'app-note-modal',
  imports: [CommonModule, ReactiveFormsModule, Dialog],
  templateUrl: './note-modal.component.html',
  styleUrls: ['./note-modal.component.scss']
})
export class NoteModalComponent implements AfterViewInit {

  @Input() existingNote: Note | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<any>();

  @ViewChild('modal') modal!: ElementRef;

  form!: ReturnType<FormBuilder['group']>;
  

  constructor(private fb: FormBuilder) {
    this.fb.group({
    title: ['', Validators.required],
    description: [''],
    categories: ['']
  });
  }

  ngAfterViewInit() {
    gsap.fromTo(this.modal.nativeElement,
      { scale: 0.9, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.4, ease: 'power3.out' }
    );

    if (this.existingNote) {
      this.form.patchValue({
        title: this.existingNote.title,
        description: this.existingNote.description,
        categories: this.existingNote.categories.join(',')
      });
    }
  }

  submit() {
    if (this.form.invalid) return;

    const value = this.form.value;

    this.save.emit({
      ...value,
      categories: value.categories
        ? value.categories.split(',').map((c:any) => c.trim())
        : []
    });

    this.closeModal();
  }

  closeModal() {
    gsap.to(this.modal.nativeElement, {
      scale: 0.9,
      opacity: 0,
      duration: 0.3,
      onComplete: () => this.close.emit()
    });
  }
}