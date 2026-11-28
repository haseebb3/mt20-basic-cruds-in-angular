import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { todoArr } from '../const/todo-data';
import { Itodo } from '../model/todo-model';
import { UuidService } from '../services/uuid.service';
import { SnackbarService } from '../services/snackbar.service';

@Component({
  selector: 'app-todo-crud',
  templateUrl: './todo-crud.component.html',
  styleUrls: ['./todo-crud.component.scss']
})
export class TodoCrudComponent implements OnInit {

  constructor(
    private gerateId: UuidService,
    private notification: SnackbarService
  ) { }

  ngOnInit(): void {
  }
  todosArr = todoArr
  isInEditMode: boolean = false;
  @ViewChild('todoItem') todoItem !: ElementRef<HTMLInputElement>;
  @ViewChild('isCompleted') isCompleted !: ElementRef<HTMLSelectElement>;

  onTodoAdd(): void {
    if(!this.todoItem.nativeElement.value){
       return this.notification.successMessage(`todo item is required field...`);
    }
    const newTodo: Itodo = {
      todoItem: this.todoItem.nativeElement.value,
      isCompleted: this.isCompleted.nativeElement.value === "yes",
      id: this.gerateId.generateRandomId()
    }

    todoArr.unshift(newTodo);
    this.notification.successMessage(`Todo with id ${newTodo.id} is added successfully...`);
    this.todoItem.nativeElement.value = ''
    this.isCompleted.nativeElement.value = 'no'
  }

  onDelete(id: string): void {
    const getConfirm: boolean = confirm(`Are you sure you want to delete todo with id : ${id}?`);
    if (getConfirm) {
      const dltIdx = todoArr.findIndex(t => t.id === id);
      todoArr.splice(dltIdx, 1);
      this.notification.successMessage(`todo with id ${id} is deleted successfully...`);
    }
  }

  onEdit(editTodo: Itodo): void {
    this.isInEditMode = true;
    this.todoItem.nativeElement.value = editTodo.todoItem;
    this.isCompleted.nativeElement.value = editTodo.isCompleted ? 'yes' : 'no';
    this.todoEditId = editTodo.id;
  }

  todoEditId !: string;
  onUpdate(): void {
    const updatedTodo: Itodo = {
      todoItem: this.todoItem.nativeElement.value,
      isCompleted: this.isCompleted.nativeElement.value === 'yes',
      id: this.todoEditId
    }
    const updateIndex: number = todoArr.findIndex(t => t.id === updatedTodo.id);
    todoArr[updateIndex] = updatedTodo;
    this.notification.successMessage(`Todo with id ${this.todoEditId} is updated successfully...`);
    this.isInEditMode = false;
    this.todoItem.nativeElement.value = ''
    this.isCompleted.nativeElement.value = 'no'
  }


  onCompleteStatusUpdate(updateObj : Itodo) : void{
    updateObj.isCompleted = !updateObj.isCompleted;
    console.log(todoArr);
  }
}
