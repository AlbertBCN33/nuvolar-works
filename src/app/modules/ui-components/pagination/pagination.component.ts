import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { IPagination } from './pagination.model';

@Component({
	selector: 'nv-pagination',
	templateUrl: './pagination.component.html',
	styleUrls: ['./pagination.component.sass']
})
export class PaginationComponent implements OnInit {

	_pagination: IPagination;
	// Total number of elements
	size: number = 0;
	// Total number of pages
	countPages: number = 0;
	// Displayed pages
	pages: number[] = [];
	// Displayed pages limit
	maxPages: number = 5;
	// Last selected page
	lastSelectedPage: number = 0;

	get pagination(): IPagination {
		return this._pagination;
	}
	@Input() set pagination(value: IPagination) {
		this._pagination = value;
		this.setPages();
	}
	@Output() pageChanged: EventEmitter<IPagination> = new EventEmitter<IPagination>();

	constructor() { }

	ngOnInit(): void {
	}

	setPages(): void {
		this.size = this._pagination.size;
		this.lastSelectedPage = this._pagination.page;
		// Calculate the number of pages
		this.countPages = Math.ceil(this._pagination.size / this._pagination.epp);
		// Limit the number of pages displayed
		if (this.countPages > this.maxPages) {
			this.pages = Array.from(new Array(this.maxPages), (x, i) => i + 1);
		} else {
			// Set the pages array
			this.pages = Array.from(new Array(this.countPages), (x, i) => i + 1);
		}
	}

	changePage(page: number): void {
		this.lastSelectedPage = this._pagination.page;
		this._pagination.page = page;
		// Update pages
		this.updatePages();
		this.pageChanged.emit(this._pagination);
	}

	// Update pages
	updatePages(): void {
		if (this.countPages > this.maxPages) {
			// There are more pages than the maximum allowed
			if (this.lastSelectedPage < this._pagination.page) {
				// Forward pagination
				if (this._pagination.page >= this.pages[this.maxPages - 1] && this._pagination.page < this.countPages) {
					// Increment pages
					this.pages.shift();
					this.pages.push(this._pagination.page + 1);
				} else if (this._pagination.page >= this.pages[this.maxPages - 1] && this._pagination.page === this.countPages) {
					// Last page selected
					this.pages.forEach((page, index) => {
						this.pages[index] = index === 0 ? this._pagination.page - (this.maxPages - 1) : this.pages[index - 1] + 1;
					});
				}
			} else if (this.lastSelectedPage > this._pagination.page) {
				// Backward pagination
				if (this.pages[this.maxPages - 1] > this.maxPages && this._pagination.page > 1) {
					// Decrement pages
					this.pages.unshift(this.pages[0] - 1);
					this.pages.pop();
				} else if (this.pages[this.maxPages - 1] > this.maxPages && this._pagination.page === 1) {
					// First page
					this.pages = Array.from(new Array(this.maxPages), (x, i) => i + 1);
				}
			}
		} else {
			// There are less pages than the maximum allowed
			this.pages = Array.from(new Array(this.countPages), (x, i) => i + 1);
		}
	}

}
