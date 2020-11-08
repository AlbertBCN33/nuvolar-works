// User followers
export interface IUserFollowers {
	id: number;
	login: string;
	html_url: string;
	avatar_url: string;
}

export class UserFollowers implements IUserFollowers {
	id: number;
	login: string;
	html_url: string;
	avatar_url: string;

	constructor(id: number, login: string, html_url: string, avatar_url: string) {
		this.id = id;
		this.login = login;
		this.html_url = html_url;
		this.avatar_url = avatar_url;
	}

}

// Github > Get user followers > Request
export interface UserFollowersRequest {
	username: string;
}


export interface IGithubFollowers {
	login: string;
	id: number;
	node_id: string;
	avatar_url: string;
	gravatar_id: string;
	url: string;
	html_url: string;
	followers_url: string;
	following_url: string;
	gists_url: string;
	starred_url: string;
	subscriptions_url: string;
	organizations_url: string;
	repos_url: string;
	events_url: string;
	received_events_url: string;
	type: string;
	site_admin: boolean;
}
