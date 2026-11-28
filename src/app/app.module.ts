import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { TodoCrudComponent } from './shared/todo-crud/todo-crud.component';
import { StudentComponent } from './shared/student/student.component';
import { PostComponent } from './shared/post/post.component';
import {MatButtonModule} from '@angular/material/button'
import { MatIconModule } from '@angular/material/icon'
import {MatSnackBarModule} from '@angular/material/snack-bar';
import { BlogsComponent } from './shared/blogs/blogs.component'

@NgModule({
  declarations: [
    AppComponent,
    TodoCrudComponent,
    StudentComponent,
    PostComponent,
    BlogsComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
