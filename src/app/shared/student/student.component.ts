import { Component, ElementRef, inject, OnInit, ViewChild } from '@angular/core';
import { Istudent } from '../model/student-model';
import { studentArr } from '../const/student';
import { UuidService } from '../services/uuid.service';
import { SnackbarService } from '../services/snackbar.service';

@Component({
  selector: 'app-student',
  templateUrl: './student.component.html',
  styleUrls: ['./student.component.scss']
})
export class StudentComponent implements OnInit {

  private uuid = inject(UuidService);
  private notification = inject(SnackbarService);

  constructor() { }

  ngOnInit(): void {
  }

  isInEditMode: boolean = false;
  studentsArray: Istudent[] = studentArr;
  @ViewChild('fname') fname !: ElementRef<HTMLInputElement>
  @ViewChild('lname') lname !: ElementRef<HTMLInputElement>
  @ViewChild('email') email !: ElementRef<HTMLInputElement>
  @ViewChild('contact') contact !: ElementRef<HTMLInputElement>
  @ViewChild('isActive') isActive !: ElementRef<HTMLSelectElement>

  onStudentAdd(): void {

    const checkValidationsOnFields = [this.fname.nativeElement.value,this.lname.nativeElement.value,
      this.email.nativeElement.value,this.contact.nativeElement.value
    ]
    for(let valid of checkValidationsOnFields){
      if(valid === ''){
        return this.notification.successMessage(`All fields are required...`);
      }
    }

    const newStudent: Istudent = {
      fname: this.fname.nativeElement.value,
      lname: this.lname.nativeElement.value,
      email: this.email.nativeElement.value,
      contact: this.contact.nativeElement.value,
      isActive: this.isActive.nativeElement.value === "yes",
      id: this.uuid.generateRandomId()
    }
    this.fname.nativeElement.value = ''
    this.lname.nativeElement.value = ''
    this.email.nativeElement.value = ''
    this.contact.nativeElement.value = ''
    this.isActive.nativeElement.value = 'no';
    studentArr.unshift(newStudent);
    this.notification.successMessage(`Student with id : ${newStudent.id} is added successfully...`);
  }

  stdEditId !: string
  onStudentEdit(editObj: Istudent): void {
    this.isInEditMode = true;
    this.stdEditId = editObj.id;
    this.fname.nativeElement.value = editObj.fname
    this.lname.nativeElement.value = editObj.lname
    this.email.nativeElement.value = editObj.email
    this.contact.nativeElement.value = editObj.contact
    this.isActive.nativeElement.value = editObj.isActive ? 'yes' : "no"
  }

  onStudentUpdate(): void {
    const updatedObj: Istudent = {
        fname: this.fname.nativeElement.value,
        lname:this.lname.nativeElement.value,
        email: this.email.nativeElement.value,
        contact: this.contact.nativeElement.value,
        isActive : this.isActive.nativeElement.value === "yes",
        id : this.stdEditId
    }
    const udpateIndex : number = studentArr.findIndex(s => s.id === this.stdEditId);
    studentArr[udpateIndex] = updatedObj;
    this.isInEditMode  = false
    this.notification.successMessage(`Student with id : ${this.stdEditId} is updated successfully...`);
    this.fname.nativeElement.value = ''
    this.lname.nativeElement.value = ''
    this.email.nativeElement.value = ''
    this.contact.nativeElement.value =''
    this.isActive.nativeElement.value = "no"
    
  }

  onStudentDelete(deleteId: string): void {
    const getConfirm: boolean = confirm(`Are you sure you wanna delete student wiht id ${deleteId}?`);
    if (getConfirm) {
      const deleteIndex = studentArr.findIndex(s => s.id === deleteId);
      studentArr.splice(deleteIndex, 1);
      this.notification.successMessage(`Student with id ${deleteId} is deleted successfully...`);
    }
  }
}
