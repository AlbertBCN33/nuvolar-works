import { Injectable } from '@angular/core';
import { ThemesTypesStrings } from '../models/theme.model';

@Injectable({
	providedIn: 'root'
})
export class ThemeService {

	private themes: ThemesTypesStrings[] = ['default', 'dark'];
	private themesValues = {
		default: {
			'--text-primary': '#495057',
			'--text-secondary': '#6c757d',
			'--color-light': '#a7c9f4',
			'--color-dark': '#2a79df',
			'--navbar-background': '#a7c9f4',
			'--navbar-text': '#ffffff',
			'--navbar-underline': '#2a79df',
			'--card-background': '#ffffff',
			'--user-card-backgound': '#ffffff',
			'--user-card-text': '#495057',
			'--subtitle': '#6c757d',
			'--form-title': '#495057',
			'--form-value': '#495057',
			'--title-text': '#495057',
			'--title-underline': '#2a79df',
			'--user-detail-bakground': '#ffffff',
			'--pagination-background': '#ffffff',
			'--pagination-background-active': '#2a79df',
			'--pagination-text': '#2a79df',
			'--pagination-text-active': '#ffffff',
			'--pagination-text-disabled': '#ced4da'
		},
		dark: {
			'--text-primary': '#333333',
			'--text-secondary': 'orange',
			'--color-light': 'blue',
			'--color-dark': '#ffffff',
			'--navbar-background': '#333333',
			'--navbar-text': '#ffffff',
			'--title-text': '#ffffff',
			'--navbar-underline': '#ffffff',
			'--card-background': '#333333',
			'--user-card-backgound': '#333333',
			'--subtitle': '#b9b9b9',
			'--form-title': '#ffffff',
			'--form-value': '#ffffff',
			'--user-card-text': '#ffffff',
			'--title-underline': '#ffffff',
			'--user-detail-bakground': '#333333',
			'--pagination-background': '#333333',
			'--pagination-background-active': '#ffffff',
			'--pagination-text': '#ffffff',
			'--pagination-text-active': '#333333',
			'--pagination-text-disabled': '#757575'
		}
	};

	constructor() { }


	setTheme(theme: ThemesTypesStrings): void {
		// Get theme values
		const themesValues: { [x: string]: string } = this.themesValues[theme];
		// Set theme values
		for (const key in themesValues) {
			if (Object.prototype.hasOwnProperty.call(themesValues, key)) {
				document.querySelector('body').style.setProperty(key, themesValues[key]);
			}
		}
	}

	getThemes(): ThemesTypesStrings[] {
		return this.themes;
	}

}
