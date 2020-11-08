import { Component, OnInit } from '@angular/core';

@Component({
	selector: 'nv-spinner',
	templateUrl: './spinner.component.html',
	styleUrls: ['./spinner.component.sass']
})
export class SpinnerComponent implements OnInit {

	text: string = 'UI_COMPONENTS.SPINNER';

	constructor() { }

	ngOnInit(): void {
	}

}
