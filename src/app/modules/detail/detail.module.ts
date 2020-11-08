import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { DetailComponent } from './detail.component';

const DETAIL_ROUTES: Routes = [
	{
		path: ':username',
		component: DetailComponent
	}
];

@NgModule({
	imports: [RouterModule.forChild(DETAIL_ROUTES)],
	exports: [RouterModule]
})
export class DetailRoutingModule { }
