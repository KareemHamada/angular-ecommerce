import { environment } from './../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CheckoutService {

  constructor(private _HttpClient :HttpClient) { }

  myHeaders: any = {token : localStorage.getItem('userToken')}


  checkOutOrder(id:string |null,shippingDetails:object):Observable<any>{
    return this._HttpClient.post(`${environment.baseUrl}/api/v1/orders/checkout-session/${id}?url=${environment.urlServer}`,
      {
         "shippingAddress":shippingDetails
      }
    )
  }
}
