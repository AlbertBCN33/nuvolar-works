import { Injectable, OnDestroy } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Injectable({
	providedIn: 'root'
})
export class TranslationsService implements OnDestroy {

	private unsubcribe: Subject<void> = new Subject<void>();

	availableLangs: string[] = ['ca', 'es', 'en'];

	constructor(
		private translate: TranslateService
	) {
		this.setLanguages();
	}

	ngOnDestroy(): void {
		this.unsubcribe.next();
		this.unsubcribe.complete();
	}


	/**
	 * Language > List
	 * @description Returns a list of the avialable languages
	 */
	getLanguages(): string[] {
		return this.translate.getLangs();
	}

	/**
	 * Language > List
	 * @description Set the list of available languages
	 */
	setLanguages(): void {
		this.translate.addLangs(this.availableLangs);
	}

	/**
	 * Language > Current
	 * @description Return the current language
	 */
	getCurrentLang(): string {
		return this.translate.currentLang;
	}

	/**
	 * Language > Current
	 * @description Return the current language
	 */
	setCurrentLang(lang: string): void {
		this.translate.use(lang);
	}

	/**
	 * Translations
	 * @description Return the translation object
	 */
	getTranslations(path: string): Promise<{ [x: string]: string }> {
		return this.translate.get(path).pipe(takeUntil(this.unsubcribe)).toPromise();
	}

}
