import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
	selector: 'nv-user-search',
	templateUrl: './user-search.component.html',
	styleUrls: ['./user-search.component.sass']
})
export class UserSearchComponent implements OnInit {

	searchForm: FormGroup;
	@Output() usernameEmit: EventEmitter<string> = new EventEmitter<string>();

	constructor(
		private fb: FormBuilder
	) { }

	ngOnInit(): void {
		this.searchForm = this.setForm();
	}

	setForm(): FormGroup {
		return this.fb.group({
			username: [null, Validators.required]
		});
	}

	reset(): void {
		this.searchForm.get('username').patchValue(null);
	}

	changed(): void {
		this.usernameEmit.emit(this.searchForm.get('username').value);
	}

}
