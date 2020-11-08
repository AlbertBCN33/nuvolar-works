import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { GithubService } from '../../../services/github.service';
import { IPagination } from '../../ui-components/pagination/pagination.model';
import { GithubUser, IUserBasic, UserBasic, UsersRequest, UsersResponse } from './user-list.model';

@Component({
	selector: 'nv-user-list',
	templateUrl: './user-list.component.html',
	styleUrls: ['./user-list.component.sass']
})
export class UserListComponent implements OnInit, OnDestroy {

	private unsubscribe: Subject<void> = new Subject<void>();

	// Users list
	usersList: UserBasic[] = [];
	// Searched username
	_username: string;
	// Pagination
	pagination: IPagination = {
		epp: 12,
		page: 1,
		size: 0
	};

	get username(): string {
		return this._username;
	}
	@Input() set username(value: string) {
		this._username = value;
		this.getUsersByCriteria();
	}

	constructor(
		private githubService: GithubService,
		private router: Router
	) { }

	ngOnInit(): void {
	}

	ngOnDestroy(): void {
		this.unsubscribe.next();
		this.unsubscribe.complete();
	}

	// Get users
	getUsersByCriteria(): void {
		if (this._username) {
			const request: UsersRequest = {
				q: this._username,
				page: this.pagination.page.toString(),
				per_page: this.pagination.epp.toString()
			};
			this.githubService.getUsersByCriteria(request).pipe(takeUntil(this.unsubscribe)).subscribe((response: UsersResponse) => {
				this.mapUsers(response.items, response.total_count);
			});
		} else {
			this.usersList.length = 0;
			this.pagination.size = this.usersList.length;
		}
	}

	// Map Users
	mapUsers(users: GithubUser[], size: number): void {
		if (users && users.length > 0) {
			this.usersList = users.map((user) => new UserBasic(user.id, user.avatar_url, user.login));
			this.pagination.size = size;
		} else {
			this.usersList.length = 0;
			this.pagination.size = this.usersList.length;
		}
	}

	// Pagination > Page changed
	updatePage($event: IPagination): void {
		this.pagination = $event;
		this.getUsersByCriteria();
	}

	// Navigate to the user detail
	detail(username: string): void {
		this.router.navigate(['/detail', username]);
	}

}
