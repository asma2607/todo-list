import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { HomeComponent } from './pages/home/home.component';  // Correct the path
import { AgentService } from './services/agent.service';  // Correct the relative path
 // Correct the path

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent
  ],
  imports: [
    BrowserModule,
    HomeComponent
    // You can add other modules like FormsModule or HttpClientModule if needed
  ],
  providers: [AgentService],
  bootstrap: [AppComponent]
})
export class AppModule { }
