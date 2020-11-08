import { Component, OnInit } from '@angular/core';

@Component({
	selector: 'nv-search',
	templateUrl: './search.component.html',
	styleUrls: ['./search.component.sass']
})
export class SearchComponent implements OnInit {

	username: string;

	constructor() { }

	ngOnInit(): void {
	}

	usernameChanged($event: string): void {
		this.username = $event;
	}

}
