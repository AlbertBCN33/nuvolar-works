import { Injectable, TemplateRef } from "@angular/core";
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { ExceptionsComponent } from './exceptions.component';
import { IException } from './exceptions.model';

@Injectable({
	providedIn: 'root'
})
export class ExceptionsService {

	exceptions: IException[] = [];
	private evModal: NgbModalRef;

	constructor(private modalService: NgbModal) { }

	dismissFn(): void {
		this.exceptions.length = 0;
	}

	setException(exceptions: IException[]): void {
		this.exceptions = this.exceptions.concat(exceptions);
		if (!this.modalService.hasOpenModals()) {
			// There is no instance of the exception modal, create one
			this.evModal = this.modalService.open(
				ExceptionsComponent,
				{ windowClass: 'nv-exception-container', size: 'sm', beforeDismiss: this.dismissFn.bind(this) }
			);
			this.evModal.componentInstance.exceptions = this.exceptions;
		} else {
			// If there is already an instance of the exception modal, don't create another one, add the new excpetions to the existing instance
			this.evModal.componentInstance.exceptions = this.exceptions;
		}
	}

}
