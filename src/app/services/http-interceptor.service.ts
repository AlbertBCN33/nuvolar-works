import { HttpErrorResponse, HttpEvent, HttpHandler, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError, finalize } from 'rxjs/operators';
import { IException } from '../modules/ui-components/exceptions/exceptions.model';
import { ExceptionsService } from '../modules/ui-components/exceptions/exceptions.service';
import { SpinnerService } from '../modules/ui-components/spinner/spinner.service';

@Injectable({
	providedIn: 'root'
})
export class HttpInterceptor implements HttpInterceptor {

	constructor(
		private spinnerService: SpinnerService,
		private exceptionService: ExceptionsService
	) {
	}


	intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
		// Start spinner
		this.spinnerService.start();
		return next.handle(request).pipe(
			catchError((response: HttpErrorResponse) => {
				// Show error exception
				console.log('HttpInterceptor > catchError - response: ', response);
				const exception: IException = {
					severity: 2,
					code: response.status,
					title: 'UI_COMPONENTS.EXCEPTIONS.' + response.status
				};
				this.exceptionService.setException([exception]);
				return throwError(response);
			}),
			finalize(() => {
				this.spinnerService.stop();
			})
		);
	}

}
