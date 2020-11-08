import { Component, Input, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';

@Component({
	selector: 'nv-input',
	templateUrl: './input.component.html',
	styleUrls: ['./input.component.sass']
})
export class InputComponent implements OnInit {

	disabled: boolean = false;

	@Input() fg: FormGroup;
	@Input() fcName: string;
	@Input() label: string;
	@Input() identifier: string;
	@Input() type: 'text' | 'number' | 'email' = 'text';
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

