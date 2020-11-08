import { ApplicationRef, ComponentFactoryResolver, ComponentRef, EmbeddedViewRef, Injectable, Injector } from '@angular/core';
import { SpinnerComponent } from './spinner.component';

@Injectable({
	providedIn: 'root'
})
export class SpinnerService {

	componentRef: ComponentRef<SpinnerComponent>;

	constructor(
		private componentFactoryResolver: ComponentFactoryResolver,
		private injector: Injector,
		private applicationRef: ApplicationRef
	) {
	}


	/**
	 * Spinner > Start
	 * @description Start the loading spinner
	 * @param text If we want to show a custom loading text. If not, a default text will be shown
	 */
	start(text?: string): void {

		// Check if there is already a spinner instance
		if (!this.isPresent()) {

			// Create the component
			this.componentRef = this.componentFactoryResolver.resolveComponentFactory(SpinnerComponent).create(this.injector);

			if (this.componentRef && this.componentRef.hostView) {
				// Set custom loading text
				this.componentRef.instance.text = text || 'UI_COMPONENTS.SPINNER';

				// Attach the component to the app ref. so that it's inside the ng component tree
				this.applicationRef.attachView(this.componentRef.hostView);

				// Get DOM element from component
				const domElem = (this.componentRef.hostView as EmbeddedViewRef<any>).rootNodes[0] as HTMLElement;

				// Append DOM element to the body
				document.body.append(domElem);

				// When the spinner is running, no pointer events allowed
				this.toggleEvents(true);
			}
		}
	}

	/**
	 * Spinner > Stop
	 * @description Stop the loading spinner
	 */
	stop(): void {
		if (this.componentRef) {
			this.applicationRef.detachView(this.componentRef.hostView);
			this.componentRef.destroy();
			this.toggleEvents(false);
		}
	}

	/**
	 * Spinner > Check instance
	 */
	isPresent(): boolean {
		let found: boolean = false;
		document.body.childNodes.forEach((childNode) => {
			if (childNode.nodeName.toUpperCase() === 'NV-SPINNER') {
				found = true;
			}
		});
		return found;
	}

	/**
	 * Spinner > Events
	 * @description Enable/Disable the pointer events on the <body></body>
	 */
	toggleEvents(enable: boolean): void {
		if (enable) {
			document.body.classList.add('no-events');
		} else {
			document.body.classList.remove('no-events');
		}
	}

}
