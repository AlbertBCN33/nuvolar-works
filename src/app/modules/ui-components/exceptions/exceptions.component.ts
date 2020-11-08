import { Component, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { IException } from './exceptions.model';
import { ExceptionsService } from './exceptions.service';

@Component({
	selector: 'nv-exceptions',
	templateUrl: './exceptions.component.html',
	styleUrls: ['./exceptions.component.sass']
})
export class ExceptionsComponent implements OnInit {

	exceptions: IException[] = [];

	constructor(public activeModal: NgbActiveModal) { }

	ngOnInit(): void {
	}

	closeModal(): void {
		this.exceptions.length = 0;
		this.activeModal.close();
	}

}
