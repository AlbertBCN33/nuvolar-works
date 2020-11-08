import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AppRoutingModule } from './app-routing.module';
import { HttpClient, HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';


// Translations
import { TranslateModule, TranslateLoader } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
export function HttpLoaderFactory(httpClient: HttpClient): TranslateHttpLoader {
	return new TranslateHttpLoader(httpClient, './assets/i18n/', '.json');
}

// App components
import { AppComponent } from './app.component';
import { NavbarComponent } from './modules/ui-components/navbar/navbar.component';
import { UserSearchComponent } from './modules/search/user-search/user-search.component';
import { UserDetailsComponent } from './modules/detail/user-details/user-details.component';
import { UserListComponent } from './modules/search/user-list/user-list.component';
import { SearchComponent } from './modules/search/search.component';
import { DetailComponent } from './modules/detail/detail.component';
import { RepositoriesComponent } from './modules/detail/repositories/repositories.component';
import { FollowersComponent } from './modules/detail/followers/followers.component';

// Common services/components
import { HttpInterceptor } from './services/http-interceptor.service';
import { SpinnerComponent } from './modules/ui-components/spinner/spinner.component';
import { ExceptionsComponent } from './modules/ui-components/exceptions/exceptions.component';
import { PaginationComponent } from './modules/ui-components/pagination/pagination.component';
import { TitleComponent } from './modules/ui-components/title/title.component';
import { InputComponent } from './modules/ui-components/input/input.component';
import { DatepickerComponent } from './modules/ui-components/datepicker/datepicker.component';
import { UrlComponent } from './modules/ui-components/url/url.component';


@NgModule({
	declarations: [
		AppComponent,
		NavbarComponent,
		UserSearchComponent,
		UserDetailsComponent,
		UserListComponent,
		SearchComponent,
		TitleComponent,
		SpinnerComponent,
		ExceptionsComponent,
		PaginationComponent,
		DetailComponent,
		RepositoriesComponent,
		FollowersComponent,
		InputComponent,
		DatepickerComponent,
		UrlComponent
	],
	imports: [
		BrowserModule,
		BrowserAnimationsModule,
		AppRoutingModule,
		ReactiveFormsModule,
		CommonModule,
		HttpClientModule,
		TranslateModule.forRoot({
			loader: {
				provide: TranslateLoader,
				useFactory: HttpLoaderFactory,
				deps: [HttpClient]
			}
		}),
		NgbModule
	],
	providers: [
		{ provide: HTTP_INTERCEPTORS, useClass: HttpInterceptor, multi: true }
	],
	bootstrap: [
		AppComponent
	]
})
export class AppModule { }
