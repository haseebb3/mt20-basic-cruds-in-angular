import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Iblogs } from '../model/blogs-model';
import { BlogsArr } from '../const/blogs-data';
import { UuidService } from '../services/uuid.service';
import { SnackbarService } from '../services/snackbar.service';
import { NodeWithI18n } from '@angular/compiler';

@Component({
  selector: 'app-blogs',
  templateUrl: './blogs.component.html',
  styleUrls: ['./blogs.component.scss']
})
export class BlogsComponent implements OnInit {

  constructor(
    private _uuid: UuidService,
    private _snackBar: SnackbarService
  ) { }

  ngOnInit(): void {
  }

  isInEditMode: boolean = false;
  blogsArr: Iblogs[] = BlogsArr;
  @ViewChild('title') title !: ElementRef<HTMLInputElement>;
  @ViewChild('content') content !: ElementRef<HTMLInputElement>;
  @ViewChild('author') author !: ElementRef<HTMLInputElement>;


  onBlogAdd(): void {
    const newObj: Iblogs = {
      title: this.title.nativeElement.value,
      content: this.content.nativeElement.value,
      author: this.author.nativeElement.value,
      id: this._uuid.generateRandomId()
    }
    this.blogsArr.unshift(newObj);
    this.title.nativeElement.value = '';
    this.content.nativeElement.value = '';
    this.author.nativeElement.value = '';
    this._snackBar.successMessage(`Blog with id : ${newObj.id} is added successfully...`);
  }

  editId !: string
  onEdit(editObj: Iblogs) {
    this.isInEditMode = true;
    this.editId = editObj.id;
    this.title.nativeElement.value = editObj.title;
    this.author.nativeElement.value = editObj.author;
    this.content.nativeElement.value = editObj.content;
  }

  onUpdate(): void {
    const updatedObj: Iblogs = {
      title: this.title.nativeElement.value,
      author: this.author.nativeElement.value,
      content: this.content.nativeElement.value,
      id: this.editId
    }
    const updateIndex: number = this.blogsArr.findIndex(b => b.id === this.editId);
    this.editId = '';
    this.blogsArr[updateIndex] = updatedObj;
    this.title.nativeElement.value = '';
    this.content.nativeElement.value = '';
    this.author.nativeElement.value = '';
    this._snackBar.successMessage(`Blog with id ${updatedObj.id} is updated successfully...`);
    this.isInEditMode = false
  }

  onDelete(id: string): void {
    const getConfirm: boolean = confirm(`Are you sure you want to delete todo with id ${id} ?`);
    if (getConfirm) {
      const dltIndex: number = this.blogsArr.findIndex(b => b.id === id);
      this.blogsArr.splice(dltIndex, 1);
      this._snackBar.successMessage(`todo with id ${id} is deleted successfully...`);
    }
  }

}
