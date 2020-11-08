import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { routingAnimations } from './modules/ui-components/routing-animations';

@Component({
	selector: 'nv-root',
	templateUrl: './app.component.html',
	styleUrls: ['./app.component.sass'],
	animations: [
		routingAnimations
	]
})
export class AppComponent {

	constructor(translate: TranslateService) {
		// this language will be used as a fallback when a translation isn't found in the current language
		translate.setDefaultLang('en');
		// the lang to use, if the lang isn't available, it will use the current loader to get them
		translate.use('en');
	}

	// Route animations
	prepareRoute(outlet: RouterOutlet): string {
		return outlet && outlet.activatedRouteData && outlet.activatedRouteData.animation;
	}

}
