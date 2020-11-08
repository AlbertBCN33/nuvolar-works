import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { defer, Observable } from 'rxjs';
import { map, timeoutWith } from 'rxjs/operators';
import { IHttpOptions, IHttpRequest } from '../models/http.model';

@Injectable({
	providedIn: 'root'
})
export class HttpService {

	constructor(private http: HttpClient) {
	}

	/**
	 * Public methods
	 * @param request Request options
	 */

	public get<T>(request: IHttpRequest): Observable<any> {
		return this.setRequest<T>(request);
	}

	public post<T>(request: IHttpRequest): Observable<any> {
		return this.setRequest<T>(request);
	}

	public put<T>(request: IHttpRequest): Observable<any> {
		return this.setRequest<T>(request);
	}

	public delete<T>(request: IHttpRequest): Observable<any> {
		return this.setRequest<T>(request);
	}

	/**
	 * Private methods
	 * @param request Request options
	 */

	private _get(request: IHttpRequest, options: IHttpOptions): Observable<any> {
		return this.http.get(request.url, options).pipe(
			timeoutWith(request.timeout,
				defer(() => {
					console.log('Timeout');
					// TODO: show exception
				})
			)
		);
	}

	private _post(request: IHttpRequest, options: IHttpOptions): Observable<any> {
		return this.http.post(request.url, request.body, options).pipe(
			timeoutWith(request.timeout,
				defer(() => {
					console.log('Timeout');
					// TODO: show exception
				})
			)
		);
	}

	private _put(request: IHttpRequest, options: IHttpOptions): Observable<any> {
		return this.http.put(request.url, request.body, options).pipe(
			timeoutWith(request.timeout,
				defer(() => {
					console.log('Timeout');
					// TODO: show exception
				})
			)
		);
	}

	private _delete(request: IHttpRequest, options: IHttpOptions): Observable<any> {
		return this.http.delete(request.url, options).pipe(
			timeoutWith(request.timeout,
				defer(() => {
					console.log('Timeout');
					// TODO: show exception
				})
			)
		);
	}

	/**
	 * Set request
	 * @param request Request configuration
	 */
	setRequest<T>(request: IHttpRequest): Observable<any> {
		// Set headers
		let headers: HttpHeaders = new HttpHeaders(request.headers || null);
		headers = headers.append('Accept', 'application/vnd.github.v3+json');

		// Set http options
		const options: IHttpOptions = {
			headers,
			params: request.params || null,
			responseType: 'text' as 'json',
			reportProgress: true
		};

		// Set request values
		request.timeout = request.timeout || 6000;
		request.parseResponse = request.parseResponse || request.parseResponse === false ? request.parseResponse : true;

		// TODO: Start spinner

		// Make http call
		let response: Observable<any> = this['_' + request.method](request, options);

		// Parse response
		if (response && request.parseResponse) {
			response = response.pipe(map((result: any) => {
				try {
					return JSON.parse(result);
				} catch (error) {
					return result;
				}
			}));
		}

		return response;
	}

}

