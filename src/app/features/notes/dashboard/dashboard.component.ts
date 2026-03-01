import { AfterViewInit, Component, inject } from '@angular/core';
import { AsyncPipe, CommonModule, DatePipe } from '@angular/common';
import { OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { BehaviorSubject, Observable, switchMap } from 'rxjs';
// PrimeNG Modules
import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { ChipModule } from 'primeng/chip';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';
import { ConfirmationService, MessageService } from 'primeng/api';
import { NotesService } from '../../../core/services/note.service';
import { Note } from '../../../shared/models/note.model';
// import { NoteService } from './note.service'; // Adjust path to your service
// import { Note } from './note.interface'; // Adjust path to your interface

@Component({
  standalone: true,
  selector: 'app-dashboard',
  imports: [
    CommonModule,
    CardModule,
    TagModule,
    ButtonModule,
    AsyncPipe,
    DatePipe,
    ReactiveFormsModule,
    CardModule, TagModule, ButtonModule, DialogModule,
    InputTextModule, TextareaModule, ChipModule,
    ConfirmDialogModule, ToastModule
  ],
  providers: [ConfirmationService, MessageService],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements AfterViewInit {
  ngAfterViewInit(): void {
    throw new Error('Method not implemented.');
  }
  private apiService = inject(NotesService);
  private fb = inject(FormBuilder);
  private confirmationService = inject(ConfirmationService);
  private messageService = inject(MessageService);

  // Trigger subject to refresh notes without reloading the page
  private refreshTrigger$ = new BehaviorSubject<void>(undefined);
  notes$: Observable<Note[]> | undefined;

  // Dialog & Form State
  noteDialog: boolean = false;
  isEditMode: boolean = false;
  currentEditingId: string | null = null;
  noteForm!: FormGroup;

  ngOnInit() {
    // Initialize Form
    this.noteForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      categories: [''] // Initializes as an empty array for p-chips
    });

    // Reactively fetch notes whenever refreshTrigger$ emits
    this.notes$ = this.refreshTrigger$.pipe(
      switchMap(() => this.apiService.getNotes())
    );
  }

  // --- UI Triggers ---

  openNew() {
    this.isEditMode = false;
    this.currentEditingId = null;
    this.noteForm.reset({ categories: '' });
    this.noteDialog = true;
  }

  openEdit(note: Note) {
    this.isEditMode = true;
    this.currentEditingId = note._id;

    // Convert the array into a comma-separated string
    const categoriesString = note.categories ? note.categories.join(', ') : '';

    this.noteForm.patchValue({
      title: note.title,
      description: note.description,
      categories: categoriesString // Pass the string here
    });

    this.noteDialog = true;
  }
  hideDialog() {
    this.noteDialog = false;
  }

  // --- CRUD Operations ---

  saveNote() {
    if (this.noteForm.invalid) return;

    const formValue = this.noteForm.value;

    // Convert the comma-separated string back into a clean array
    const categoriesArray = formValue.categories
      ? formValue.categories
        .split(',')                     // Split by comma
        .map((cat: string) => cat.trim()) // Remove extra spaces
        .filter((cat: string) => cat.length > 0) // Remove empty items
      : [];

    // Create the final object to send to the API
    const noteData = {
      title: formValue.title,
      description: formValue.description,
      categories: categoriesArray
    };

    if (this.isEditMode && this.currentEditingId) {
      // UPDATE
      this.apiService.updateNote(this.currentEditingId, noteData).subscribe({
        next: () => {
          this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Note Updated' });
          this.refreshTrigger$.next(); // Refresh list
          this.hideDialog();
        },
        error: () => this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Failed to update note' })
      });
    } else {
      // CREATE
      this.apiService.createNote(noteData).subscribe({
        next: () => {
          this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Note Created' });
          this.refreshTrigger$.next(); // Refresh list
          this.hideDialog();
        },
        error: () => this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Failed to create note' })
      });
    }
  }

  confirmDelete(note: Note) {
    this.confirmationService.confirm({
      message: `Are you sure you want to delete "${note.title}"?`,
      header: 'Confirm Deletion',
      icon: 'pi pi-exclamation-triangle',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        this.apiService.deleteNote(note._id).subscribe({
          next: () => {
            this.messageService.add({ severity: 'success', summary: 'Deleted', detail: 'Note has been removed' });
            this.refreshTrigger$.next(); // Refresh list
          },
          error: () => this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Failed to delete note' })
        });
      }
    });
  }
}
