import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Ipost } from 'src/app/shared/models/post';

@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss']
})
export class PostCardComponent implements OnInit {
  @Input() getPostArr !: Ipost[];
  @Output() emitRemoveID : EventEmitter<string> = new EventEmitter<string>();
  @Output() emitEditPost: EventEmitter<Ipost> = new EventEmitter<Ipost>();

  constructor() { }

  ngOnInit(): void {
  }

  trackByPostID(index: number, post: Ipost){
    return post.postID;
  }

  onRemovePost(removeID: string){
    this.emitRemoveID.emit(removeID);
  }

  onEditPost(editPost: Ipost){
    this.emitEditPost.emit(editPost);
  }
}