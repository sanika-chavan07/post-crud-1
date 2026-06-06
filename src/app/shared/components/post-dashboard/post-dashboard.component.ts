import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { SnackBarService } from 'src/app/shared/service/snackBar.service';
import { Ipost } from 'src/app/shared/models/post';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss']
})
export class PostDashboardComponent implements OnInit {
  postArr: Ipost[] = []
  editPostObj !: Ipost;

  constructor(
    private _matDialog: MatDialog,
    private _snackbar: SnackBarService
  ) { }

  ngOnInit(): void {
    this.postArr = [
      {
        title: "Angular Dependency Injection",
        postID: "POST201",
        content: "Understanding how DI works in Angular services and components.",
        isCompleted: false
      },
      {
        title: "Angular Lifecycle Hooks",
        postID: "POST202",
        content: "Exploring ngOnInit, ngOnChanges, ngOnDestroy and more.",
        isCompleted: true
      },
      {
        title: "RxJS Observables",
        postID: "POST203",
        content: "Working with streams, observables and operators in Angular.",
        isCompleted: false
      },
      {
        title: "Angular Material UI",
        postID: "POST204",
        content: "Using Angular Material components for better UI design.",
        isCompleted: true
      },
      {
        title: "HTTP Client in Angular",
        postID: "POST205",
        content: "Fetching data from APIs using HttpClient module.",
        isCompleted: true
      }
    ];
  }

  getNewPost(newPost: Ipost) {
    this.postArr.unshift(newPost);
  }

  getRemoveID(removeID: string) {
    let config = new MatDialogConfig();
    config.data = `Are you sure, ypu want to remove this post with id ${removeID}`;
    config.width = '400px';
    config.disableClose = true;
    let dialogRef = this._matDialog.open(GetConfirmComponent, config)
    dialogRef.afterClosed()
      .subscribe({
        next: resp => {
          if (resp) {
            let getIndex = this.postArr.findIndex(p => p.postID === removeID);
            this.postArr.splice(getIndex, 1);
            this._snackbar.openSnackBar(`The post with id ${removeID} is removed sucessfully!!!`)
          }
        },
        error: err => {
          this._snackbar.openSnackBar(err.msg);
        }
      })
  }

  getEditPost(editPst: Ipost) {
    this.editPostObj = editPst;
  }

  getUpdatedPost(updatedPost: Ipost) {
    let getIndex = this.postArr.findIndex(p => p.postID === updatedPost.postID)
    this.postArr[getIndex] = updatedPost;
    this._snackbar.openSnackBar(`The post with id ${updatedPost.postID} is updated successfully!!!`)
  }

}