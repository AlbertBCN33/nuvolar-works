// User list model
export interface IUserBasic {
	id: number;
	avatar_url: string;
	username: string;
}

export class UserBasic implements IUserBasic {
	id: number;
	avatar_url: string;
	username: string;

	constructor(id: number, avatar_url: string, username: string) {
		this.id = id;
		this.avatar_url = avatar_url;
		this.username = username;
	}
}

// Github > Get users > Request
export interface UsersRequest {
	q: string;
	page: string;
	per_page: string;
}

// Github > Get users > Response
export interface UsersResponse {
	total_count: number;
	incomplete_results: boolean;
	items: GithubUser[];
}

// Github > User model
export interface GithubUser {
	avatar_url: string;
	events_url: string;
	followers_url: string;
	following_url: string;
	gists_url: string;
	gravatar_id: string;
	html_url: string;
	id: number;
	login: string;
	node_id: string;
	organizations_url: string;
	received_events_url: string;
	repos_url: string;
	score: number;
	site_admin: boolean;
	starred_url: string;
	subscriptions_url: string;
	type: string;
	url: string;
}
