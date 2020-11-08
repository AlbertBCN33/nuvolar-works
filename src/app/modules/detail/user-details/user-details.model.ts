// User details
export interface IUserDetails {
	avatar_url: string;
	name: string;
	location: string;
	bio: string;
	email: string;
	blog: string;
	url: string;
	company: string;
	twitter_username: string;
	created_at: string;
}

export class UserDetails implements IUserDetails {
	avatar_url: string;
	name: string;
	location: string;
	bio: string;
	email: string;
	blog: string;
	url: string;
	company: string;
	twitter_username: string;
	created_at: string;

	constructor(params?: UserDetailsResponse) {
		this.avatar_url = params?.avatar_url || null;
		this.name = params?.name || null;
		this.location = params?.location || null;
		this.bio = params?.bio || null;
		this.email = params?.email || null;
		this.blog = params?.blog || null;
		this.url = params?.url || null;
		this.company = params?.company || null;
		this.twitter_username = params?.twitter_username || null;
		this.created_at = params?.created_at || null;
	}

}


// Github > Get user details > Request
export interface UserDetailsRequest {
	username: string;
}

// Github > Get user details > Response
export interface UserDetailsResponse {
	avatar_url: string;
	bio: string;
	blog: string;
	company: string;
	created_at: string;
	email: string;
	events_url: string;
	followers: number;
	followers_url: string;
	following: number;
	following_url: string;
	gists_url: string;
	gravatar_id: string;
	hireable: boolean;
	html_url: string;
	id: number;
	location: string;
	login: string;
	name: string;
	node_id: string;
	organizations_url: string;
	public_gists: number;
	public_repos: number;
	received_events_url: string;
	repos_url: string;
	site_admin: boolean;
	starred_url: string;
	subscriptions_url: string;
	twitter_username: string;
	type: string;
	updated_at: string;
	url: string;
}
