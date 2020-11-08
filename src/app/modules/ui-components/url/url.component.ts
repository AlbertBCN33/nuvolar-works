import { Component, Input, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';

@Component({
	selector: 'nv-url',
	templateUrl: './url.component.html',
	styleUrls: ['./url.component.sass']
})
export class UrlComponent implements OnInit {

	@Input() fg: FormGroup;
	@Input() fcName: string;
	@Input() label: string;
	@Input() identifier: string;

	constructor() { }

	ngOnInit(): void {
	}

}
