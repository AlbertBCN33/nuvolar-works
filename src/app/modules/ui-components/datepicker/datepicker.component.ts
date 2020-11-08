import { Component, Input, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { NgbDateAdapter, NgbDateParserFormatter } from '@ng-bootstrap/ng-bootstrap';
import { CustomAdapter } from 'src/app/services/date-adapter.service';
import { CustomDateParserFormatter } from 'src/app/services/date-parser.service';

@Component({
	selector: 'nv-datepicker',
	templateUrl: './datepicker.component.html',
	styleUrls: ['./datepicker.component.sass'],
	providers: [
		{
			provide: NgbDateParserFormatter,
			useClass: CustomDateParserFormatter
		},
		{
			provide: NgbDateAdapter,
			useClass: CustomAdapter
		}
	]
})
export class DatepickerComponent implements OnInit {

	disabled: boolean = false;

	@Input() fg: FormGroup;
	@Input() fcName: string;
	@Input() label: string;
	@Input() placeholder: string;
	@Input() identifier: string;
	get disable(): boolean | string {
		return this.disabled;
	}
	@Input() set disable(value: boolean | string) {
		this.disabled = value === 'true' || value === true ? true : false;
		if (this.fg) {
			this.enableDisable();
		}
	}

	constructor() { }


	ngOnInit(): void {
		this.enableDisable();
	}

	enableDisable(): void {
		if (this.disabled) {
			this.fg.get(this.fcName).disable({ emitEvent: true });
		} else {
			this.fg.get(this.fcName).enable({ emitEvent: true });
		}
	}

}
