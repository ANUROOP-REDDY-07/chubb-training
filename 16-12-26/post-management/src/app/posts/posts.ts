import { Component, inject, signal } from '@angular/core';
import { post, PostsService } from '../posts-service';

@Component({
  imports: [],
  selector: 'app-posts',
  styleUrl: './posts.css',
  templateUrl: './posts.html',
})
export class Posts {
  postService=inject(PostsService);
  posts=signal<post[]>([]);
  loadTrue=signal(false);

  message=signal('')

  loadUsers(){
    this.postService.getPosts().subscribe({
      next:data=>{
        this.posts.set(data);
        this.loadTrue.set(true);
        this.message.set('All posts loaded');
      },
    
      error:err=>{
        this.loadTrue.set(false);
      console.log(err);
      this.message.set('unable to load the users');
    }
  });
  }

  getPostByID(id:number){
    this.postService.getPostByID(id).subscribe({
      next:data=>{
        console.log(data);
        this.message.set('User found: ' + data.userId);
      },
      error:err=>{
        console.log(err);
        this.message.set('post not found');
        this.message.set('post could not be retrieved');
      }
    });
  }

  create() {
  const postToAdd = {
    userId: 101,
    title: 'angular development',
    body: 'hii there, here is a demo of angular'
  };

  this.postService.addPost(postToAdd).subscribe({
    next: data => {
      this.posts.update(oldPosts => [...oldPosts, data]);
    },
    error: err => console.error('Create failed:', err)
  });
}

  delete(id:number){
    this.postService.deleteUser(id).subscribe({
      next:data=>{
        console.log('deleted:',data);
        this.posts.update(oldPosts=>oldPosts.filter(u=>u.id!==id));
      },
      error:err=>console.log(err)
    });
  }


}
