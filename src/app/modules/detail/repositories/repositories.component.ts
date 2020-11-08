import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { GithubService } from 'src/app/services/github.service';
import { IPagination } from '../../ui-components/pagination/pagination.model';
import { IGithubUserRepo, UserRepo, UserReposRequest, UserReposResponse } from './repositories.model';

@Component({
	selector: 'nv-repositories',
	templateUrl: './repositories.component.html',
	styleUrls: ['./repositories.component.sass']
})
export class RepositoriesComponent implements OnInit, OnDestroy {

	private unsubscribe: Subject<void> = new Subject<void>();
	userRepos: UserRepo[] = [];
	// Pagination
	pagination: IPagination = {
		epp: 10,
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
		const request: UserReposRequest = {
			username: this.username,
			page: this.pagination.page.toString(),
			per_page: this.pagination.epp.toString()
		};
		this.githubService.getUserRepos(request).pipe(takeUntil(this.unsubscribe)).subscribe((response: UserReposResponse) => {
			this.mapRepos(response.items, response.total_count);
		});
	}

	// Map repos
	mapRepos(repos: IGithubUserRepo[], size: number): void {
		if (repos && repos.length > 0) {
			this.userRepos = repos.map((repo) => new UserRepo(repo.id, repo.name, repo.html_url, repo.created_at, repo.description));
			this.pagination.size = size;
		} else {
			this.userRepos.length = 0;
			this.pagination.size = this.userRepos.length;
		}
	}

	// Pagination > Page changed
	updatePage($event: IPagination): void {
		this.pagination = $event;
		this.getData();
	}

}
