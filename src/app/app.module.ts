import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { App } from './app';
import { Home } from './home/home';
import { Menu } from './menu/menu';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { Footer } from './footer/footer';
import { Header } from './header/header';
import { routes } from './app.routes';

@NgModule({
  declarations: [
    App,
    Header,
    Home,
    Menu,
    About,
    Contact,
    Footer
  ],
  imports: [
    BrowserModule,
    RouterModule.forRoot(routes)
  ],
  providers: [],
  bootstrap: [App]
})
export class AppModule { }