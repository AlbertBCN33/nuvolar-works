import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

const routes: Routes = [
	{
		path: '',
		redirectTo: 'search',
		pathMatch: 'prefix'
	},
	{
		path: 'search',
		loadChildren: () => import('./modules/search/search.module').then(m => m.SearchRoutingModule),
		data: { animation: 'Search' }
	},
	{
		path: 'detail',
		loadChildren: () => import('./modules/detail/detail.module').then(m => m.DetailRoutingModule),
		data: { animation: 'Detail' }
	}
];

@NgModule({
	imports: [RouterModule.forRoot(routes)],
	exports: [RouterModule]
})
export class AppRoutingModule { }
