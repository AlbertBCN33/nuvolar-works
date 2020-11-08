import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { GithubService } from 'src/app/services/github.service';
import { IPagination } from '../../ui-components/pagination/pagination.model';
import { IGithubFollowers, UserFollowers, UserFollowersRequest } from './followers.model';

@Component({
	selector: 'nv-followers',
	templateUrl: './followers.component.html',
	styleUrls: ['./followers.component.sass']
})
export class FollowersComponent implements OnInit, OnDestroy {

	private unsubscribe: Subject<void> = new Subject<void>();
	userFollowers: UserFollowers[] = [];
	paginatedFollowers: UserFollowers[] = [];
	// Pagination
	pagination: IPagination = {
		epp: 5,
		page: 1,
		size: 0
	};

	@Input() username: string;

	constructor(private githubService: GithubService) { }

	ngOnInit(): void {
		this.getData();
	}

	ngOnDestroy(): void {
		this.unsubscribe.next();
		this.unsubscribe.complete();
	}

	getData(): void {
		const request: UserFollowersRequest = { username: this.username };
		this.githubService.getUserFollowers(request).pipe(takeUntil(this.unsubscribe)).subscribe((response: IGithubFollowers[]) => {
			this.mapFollowers(response, response.length);
		});
	}

	// Map followers
	mapFollowers(followers: IGithubFollowers[], size: number): void {
		if (followers && followers.length > 0) {
			this.userFollowers = followers.map((follower) => new UserFollowers(follower.id, follower.login, follower.html_url, follower.avatar_url));
			this.pagination.size = size;
			this.paginationFilter();
		} else {
			this.userFollowers.length = 0;
			this.paginatedFollowers.length = 0;
			this.pagination.size = this.userFollowers.length;
		}
	}

	// Pagination > Page changed
	updatePage($event: IPagination): void {
		this.pagination = $event;
		this.paginationFilter();
	}

	// Pagination > Filter page items (frontend pagination)
	paginationFilter(): void {
		const start: number = (this.pagination.page - 1) * this.pagination.epp;
		const end: number = start + this.pagination.epp;
		this.paginatedFollowers = this.userFollowers.slice(start, end);
	}

}
