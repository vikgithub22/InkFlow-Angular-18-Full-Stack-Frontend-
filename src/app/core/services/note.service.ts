import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Note } from '../../shared/models/note.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NotesService {

  constructor(private api: ApiService) {}

  getNotes(): Observable<Note[]> {
    return this.api.get<Note[]>('notes');
  }

  createNote(data: any): Observable<Note> {
    return this.api.post<Note>('notes', data);
  }

  updateNote(id: string, data: any): Observable<Note> {
    return this.api.put<Note>(`notes/${id}`, data);
  }

  deleteNote(id: string) {
    return this.api.delete(`notes/${id}`);
  }
}