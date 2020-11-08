import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
	selector: 'nv-detail',
	templateUrl: './detail.component.html',
	styleUrls: ['./detail.component.sass']
})
export class DetailComponent implements OnInit {

	username: string;

	constructor(
		private actRoute: ActivatedRoute
	) { }

	ngOnInit(): void {
		this.username = this.actRoute.snapshot.params.username;
	}

}
