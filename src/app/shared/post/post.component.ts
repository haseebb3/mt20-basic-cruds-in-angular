import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Ipost } from '../model/post-model';
import { postArr } from '../const/post-data';
import { UuidService } from '../services/uuid.service';
import { SnackbarService } from '../services/snackbar.service';

@Component({
  selector: 'app-post',
  templateUrl: './post.component.html',
  styleUrls: ['./post.component.scss']
})
export class PostComponent implements OnInit {

  constructor(
    private _uuid : UuidService,
    private  _sanckBar : SnackbarService
  ) { }

  ngOnInit(): void {
  }

  isInEditMode : boolean = false;
  postArr : Ipost[] = postArr;
  @ViewChild('title') title !: ElementRef<HTMLInputElement>
  @ViewChild('content')  content !: ElementRef<HTMLInputElement>
  @ViewChild('url')  url !: ElementRef<HTMLInputElement>


  onPostAdd() : void{
    const newPost : Ipost = {
      title : this.title.nativeElement.value,
      url : this.url.nativeElement.value,
      content : this.content.nativeElement.value,
      id : this._uuid.generateRandomId()
    }
    this.title.nativeElement.value = '';
    this.content.nativeElement.value  = '';
    this.url.nativeElement.value = '';
    console.log(newPost);
    postArr.unshift(newPost);
    this._sanckBar.successMessage(`New post with id ${newPost.id} is added successfully...`);    
  }

  editId !:  string;
  onPostEdit(editPost : Ipost) : void{
    this.isInEditMode = true;
    this.editId = editPost.id;
    this.title.nativeElement.value = editPost.title;
    this.content.nativeElement.value = editPost.content;
    this.url.nativeElement.value = editPost.url;
  }


  onPostUpdate() : void{
    const updatedObj : Ipost = {
      title : this.title.nativeElement.value,
      url  : this.url.nativeElement.value,
      id : this.editId,
      content : this.content.nativeElement.value
    }
    const updateIndex : number = postArr.findIndex(p => p.id === this.editId);
    postArr[updateIndex] = updatedObj; 
    this.editId = '';
    this.isInEditMode = false
    this.title.nativeElement.value = '';
    this.content.nativeElement.value  = '';
    this.url.nativeElement.value = '';
    this._sanckBar.successMessage(`Post with id ${this.editId} is updated successfully...`);   
  }

  onPostDelete(id : string) : void{
      const getConfirm : boolean = confirm(`Are you sure you want to delete post with id : ${id}?`);
      if(getConfirm){
        const deleteIndex : number = postArr.findIndex(p => p.id === id);
        postArr.splice(deleteIndex,1);
        this._sanckBar.successMessage(`Post with id : ${id} is deleeted successfully...`);
      }
  }
}
