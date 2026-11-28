import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class SnackbarService {

  constructor(
    private _snackbar : MatSnackBar
  ) { }

  successMessage(msg : string) : void{
    this._snackbar.open(msg, "Close", {
      verticalPosition : 'top',
      horizontalPosition : 'start',
      duration : 3000
    })
  }
}
