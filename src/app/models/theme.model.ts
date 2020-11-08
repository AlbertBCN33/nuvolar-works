export interface ITheme {
	id: ThemesTypesStrings;
	label: string;
	active: boolean;
}

export class Theme implements ITheme {
	id: ThemesTypesStrings;
	label: string;
	active: boolean;

	constructor(id: ThemesTypesStrings, label: string, active: boolean) {
		this.id = id;
		this.label = label;
		this.active = active;
	}

}

export enum ThemesTypes {
	default = 'default',
	dark = 'dark'
}
export type ThemesTypesStrings = keyof typeof ThemesTypes;
