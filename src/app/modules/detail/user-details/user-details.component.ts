import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { GithubService } from 'src/app/services/github.service';
import { UserDetails, UserDetailsRequest, UserDetailsResponse } from './user-details.model';

@Component({
	selector: 'nv-user-details',
	templateUrl: './user-details.component.html',
	styleUrls: ['./user-details.component.sass']
})
export class UserDetailsComponent implements OnInit, OnDestroy {

	private unsubscribe: Subject<void> = new Subject<void>();

	// Screen data
	userDetails: UserDetails = new UserDetails();
	detailsForm: FormGroup;

	@Input() username: string;

	constructor(
		private githubService: GithubService,
		private fb: FormBuilder
	) { }


	ngOnInit(): void {
		this.detailsForm = this.setForm();
		this.getData();
	}

	ngOnDestroy(): void {
		this.unsubscribe.next();
		this.unsubscribe.complete();
	}

	getData(): void {
		const request: UserDetailsRequest = { username: this.username };
		this.githubService.getUserDetails(request).pipe(takeUntil(this.unsubscribe)).subscribe((response: UserDetailsResponse) => {
			this.userDetails = new UserDetails(response);
			// Set form values
			for (const control in this.detailsForm.controls) {
				if (Object.prototype.hasOwnProperty.call(this.detailsForm.controls, control)) {
					this.detailsForm.get(control).setValue(this.userDetails[control]);
				}
			}
		});
	}

	// Detail form > Initialize
	setForm(): FormGroup {
		return this.fb.group({
			blog: [],
			company: [],
			twitter_username: [],
			created_at: [],
			url: [],
			email: []
		});
	}

}
