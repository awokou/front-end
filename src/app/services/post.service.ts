import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Post } from '../models/post.model';

@Injectable({
  providedIn: 'root'
})
export class PostService {

  // Base URL (via proxy Angular)
  private readonly baseUrl = '/api/posts';

  constructor(private http: HttpClient) { }

  // GET /api/posts
  findAll(): Observable<Post[]> {
    return this.http.get<Post[]>(this.baseUrl);
  }

  // GET /api/posts/{id}
  findById(id: number): Observable<Post> {
    return this.http.get<Post>(`${this.baseUrl}/${id}`);
  }

  // POST /api/posts
  create(post: Post): Observable<Post> {
    return this.http.post<Post>(this.baseUrl, post);
  }

  // PUT /api/posts/{id}
  update(id: number, post: Post): Observable<Post> {
    return this.http.put<Post>(`${this.baseUrl}/${id}`, post);
  }

  // DELETE /api/posts/{id}
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
