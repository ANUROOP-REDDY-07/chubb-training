import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';

export interface post{
    userId:number;
    id:number;
    title:String;
    body:String
}

@Service()
export class PostsService {
    private http=inject(HttpClient);
    private apiUrl='https://jsonplaceholder.typicode.com/posts';


    getPosts(){
        return this.http.get<post[]>(this.apiUrl);
    }


    getPostByID(id:number){
        return this.http.get<post>(`${this.apiUrl}/${id}`)
    }


    addPost(post:Omit<post,'id'>){
        return this.http.post<post>(this.apiUrl,post);
    }

    updateUser(id:number,post:post){
        return this.http.put<post>(`${this.apiUrl}/${id}`,post);

    }


    patchUser(){

    }

    deleteUser(id:number){
        return this.http.delete(`${this.apiUrl}/${id}`)
    }


}




