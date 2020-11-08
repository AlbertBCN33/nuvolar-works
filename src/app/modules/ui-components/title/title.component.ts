import { Component, Input, OnInit } from '@angular/core';

@Component({
	selector: 'nv-title',
	templateUrl: './title.component.html',
	styleUrls: ['./title.component.sass']
})
export class TitleComponent implements OnInit {

	@Input() label: string;

	constructor() { }

	ngOnInit(): void {
	}

}
