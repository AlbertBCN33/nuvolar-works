import { Injectable } from '@angular/core';
import { INavbar } from './navbar.model';

@Injectable({
	providedIn: 'root'
})
export class NavbarService {

	constructor() { }

	getMenuList(): INavbar[] {
		return [
			{
				id: 'search',
				label: 'SEARCH.MENU_TITLE',
				active: true,
				path: 'search'
			}
		];
	}


}
