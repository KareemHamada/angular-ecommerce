import { isPlatformBrowser } from '@angular/common';
import { inject, Injectable, PLATFORM_ID, Renderer2, RendererFactory2 } from '@angular/core';
import { platformBrowser } from '@angular/platform-browser';
import { TranslateService } from '@ngx-translate/core';

@Injectable({
  providedIn: 'root'
})
export class MytranslateService {
  private readonly _TranslateService = inject(TranslateService);
  private readonly _platId = inject(PLATFORM_ID)
    private readonly _Renderer2 = inject(RendererFactory2).createRenderer(null,null)


  constructor() {

    if(isPlatformBrowser(this._platId)){
      //1- set default lang
      this._TranslateService.setDefaultLang('en')
      

      this.setLang();
    }

   }


  setLang(): void {

    //2- get lang from localStorage 
      const savedLang  = localStorage.getItem('lang'); 
      //3- use language if found
      if(savedLang !== null){
        this._TranslateService.use(savedLang !);
      }

    if (savedLang === 'en') {
      // Remove RTL class to ensure LTR layout
      //document.body.classList.remove('rtl');
      this._Renderer2.removeClass(document.body,'rtl')


      this._Renderer2.setAttribute(document.documentElement,'lang','en')

    } else if (savedLang === 'ar') {
      // Add RTL class for Arabic
      
      //document.body.classList.add('rtl');
      this._Renderer2.addClass(document.body,'rtl')
      this._Renderer2.setAttribute(document.documentElement,'lang','ar')

    }
  }


  changeLang(lang : string):void {
    if(isPlatformBrowser(this._platId)){
      localStorage.setItem('lang'  , lang);
    }
    this.setLang();
  }

}
