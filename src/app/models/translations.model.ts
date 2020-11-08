export interface ILanguages {
	id: string;
	label: string;
	active: boolean;
}

export class Languages implements ILanguages {
	id: string;
	label: string;
	active: boolean;

	constructor(id: string, label: string, active: boolean) {
		this.id = id;
		this.label = label;
		this.active = active;
	}

}
