import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IHttpRequest } from '../models/http.model';
import { HttpService } from './http.service';
import { UserDetailsRequest, UserDetailsResponse } from '../modules/detail/user-details/user-details.model';
import { UsersRequest, UsersResponse } from '../modules/search/user-list/user-list.model';
import { UserReposRequest, UserReposResponse } from '../modules/detail/repositories/repositories.model';
import { IGithubFollowers, UserFollowersRequest } from '../modules/detail/followers/followers.model';

@Injectable({
	providedIn: 'root'
})
export class GithubService {

	private API = 'https://api.github.com/';


	constructor(private httpService: HttpService) { }


	/**
	 * Search users
	 * @description Search users by username
	 * @param request Username
	 */
	getUsersByCriteria(request: UsersRequest): Observable<UsersResponse> {
		const options: IHttpRequest = {
			url: this.API + 'search/users',
			params: {
				q: request.q,
				page: request.page,
				per_page: request.per_page
			},
			method: 'get'
		};
		return this.httpService.get(options);
	}

	/**
	 * User detail
	 * @description Get the user public details
	 * @param request Username
	 */
	getUserDetails(request: UserDetailsRequest): Observable<UserDetailsResponse> {
		const options: IHttpRequest = {
			url: this.API + 'users/' + request.username,
			method: 'get'
		};
		return this.httpService.get(options);
	}

	/**
	 * User repositories
	 * @description Get the user repositories
	 * @param request Username
	 */
	getUserRepos(request: UserReposRequest): Observable<UserReposResponse> {
		const options: IHttpRequest = {
			url: this.API + 'search/repositories',
			params: {
				q: request.username,
				page: request.page,
				per_page: request.per_page
			},
			method: 'get'
		};
		return this.httpService.get(options);
	}

	/**
	 * User followers
	 * @description Get the user followers
	 * @param request Username
	 */
	getUserFollowers(request: UserFollowersRequest): Observable<IGithubFollowers[]> {
		const options: IHttpRequest = {
			url: this.API + 'users/' + request.username + '/followers',
			method: 'get'
		};
		return this.httpService.get(options);
	}

}
