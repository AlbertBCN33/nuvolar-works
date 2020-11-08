import { HttpHeaders, HttpParams } from '@angular/common/http';

export interface IHttpOptions {
	headers: HttpHeaders | { [x: string]: string | string[] };
	params: HttpParams | { [x: string]: string | string[] };
	responseType: 'json';
	reportProgress: boolean;
}

export interface IHttpRequest {
	method: 'get' | 'post' | 'put' | 'delete';
	url: string;
	headers?: { [x: string]: string | string[] };
	params?: HttpParams | { [x: string]: string | string[] };
	body?: { [x: string]: any };
	timeout?: number;
	parseResponse?: boolean;
}
