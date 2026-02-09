import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { Footer } from './footer/footer';
import { Sidebar } from './sidebar/sidebar';
import { Yousuf } from './yousuf/yousuf';
import { Kareem } from './kareem/kareem';
import { Hamza } from './hamza/hamza';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer,Sidebar,Yousuf,Kareem,Hamza],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('HelloWorld');
}
