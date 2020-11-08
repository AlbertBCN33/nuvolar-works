import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ITheme, Theme, ThemesTypesStrings } from 'src/app/models/theme.model';
import { Languages } from 'src/app/models/translations.model';
import { ThemeService } from 'src/app/services/theme.service';
import { TranslationsService } from 'src/app/services/translations.service';
import { INavbar } from './navbar.model';
import { NavbarService } from './navbar.service';

@Component({
	selector: 'nv-navbar',
	templateUrl: './navbar.component.html',
	styleUrls: ['./navbar.component.sass'],
	providers: [NavbarService]
})
export class NavbarComponent implements OnInit {

	menuList: INavbar[] = [];
	languages: Languages[] = [];
	themes: ITheme[] = [];
	collapsed: boolean;

	constructor(
		private navbarService: NavbarService,
		private router: Router,
		private translationService: TranslationsService,
		private themeService: ThemeService
	) { }

	ngOnInit(): void {
		// Get menu list
		this.menuList = this.navbarService.getMenuList();
		// Get available languages
		this.setLanguages();
		// Get available themes
		this.setThemes();
	}

	menuClick(item: INavbar): void {
		this.updateActive(item);
		this.navigate(item.path);
	}

	updateActive(item: INavbar): void {
		this.menuList.map((menuItem) => {
			menuItem.active = menuItem.id === item.id ? true : false;
		});
	}

	navigate(path: string): void {
		this.router.navigate([path]);
	}

	// Language > Set languages list
	async setLanguages(): Promise<void> {
		const langs = this.translationService.getLanguages();
		const langsTranlations = await this.translationService.getTranslations('LANGUAGES.AVAILABLE_LANGS');
		this.languages = langs.map((lang) => new Languages(lang, langsTranlations[lang], false));
	}

	// Language > Change current language
	changeLang(lang: string): void {
		this.translationService.setCurrentLang(lang);
		this.setLanguages();
		this.setThemes();
	}

	// Theme > Set themes list
	async setThemes(): Promise<void> {
		const themes = this.themeService.getThemes();
		const themeTranlations = await this.translationService.getTranslations('THEME.AVAILABLE_THEMES');
		this.themes = themes.map((theme) => new Theme(theme, themeTranlations[theme], false));
	}

	// Theme
	changeTheme(id: ThemesTypesStrings): void {
		this.themeService.setTheme(id);
	}

	/**
	 * Collapse menu
	 * @description In mobile the navbar is collapsed by default
	 */
	collapseMenu(): void {
		if ((!this.collapsed && this.collapsed === false) || this.collapsed) {
			this.collapsed = !this.collapsed;
		} else {
			this.collapsed = false;
		}
	}

}
