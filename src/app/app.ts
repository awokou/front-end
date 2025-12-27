import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Post } from './models/post.model';
import { PostService } from './services/post.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('frontend');

  posts: Post[] = [];
  loading = false;
  error?: string;
  selectedPost?: Post;

  constructor(private postService: PostService) { }

  ngOnInit(): void {
    this.loadPosts();
  }

  loadPosts(): void {
    this.loading = true;
    this.postService.findAll().subscribe({
      next: (data) => {
        this.posts = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Erreur lors du chargement des posts';
        this.loading = false;
      },
      complete: () => {
        console.log('Chargement terminé');
      }
    });
  }

  truncate(text: string, limit = 80): string {
    return text.length > limit
      ? text.substring(0, limit) + '...'
      : text;
  }

  openDetails(post: Post): void {
    this.selectedPost = post;
  }

  closeDetails(): void {
    this.selectedPost = undefined;
  }

  deletePost(id: number): void {
    if (!confirm('Supprimer ce post ?')) {
      return;
    }

    this.postService.delete(id).subscribe({
      next: () => {
        // Mise à jour locale après suppression
        this.posts = this.posts.filter(p => p.id !== id);
      },
      error: () => {
        this.error = 'Erreur lors de la suppression';
      }
    });
  }
}
