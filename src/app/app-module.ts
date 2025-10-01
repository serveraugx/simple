import { NgModule, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { LucideAngularModule, GraduationCap, Heart, Shield, Syringe, CheckCircle, Users, Award, ArrowRight, Clock, BookOpen, Trophy } from 'lucide-angular';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { HomePage } from './component/home-page/home-page';

@NgModule({
  declarations: [
    App,
    HomePage
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    LucideAngularModule.pick({ GraduationCap, Heart, Shield, Syringe, CheckCircle, Users, Award, ArrowRight, Clock, BookOpen, Trophy })

    
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideClientHydration(withEventReplay())
  ],
  bootstrap: [App]
})
export class AppModule { }
