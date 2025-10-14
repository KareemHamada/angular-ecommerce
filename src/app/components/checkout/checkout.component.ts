import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { CheckoutService } from '../../core/services/checkout.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.css'
})
export class CheckoutComponent implements OnInit{

  private readonly _ActivatedRoute = inject(ActivatedRoute)
  private readonly _CheckoutService = inject(CheckoutService)

  cartId : string | null = "";
  ngOnInit(): void {
    this._ActivatedRoute.paramMap.subscribe({
      next:(params) => {
        this.cartId = params.get('id');
        console.log(this.cartId)
      }
    })
  }

  orders: FormGroup = new FormGroup({
    details: new FormControl(null),
    phone: new FormControl(null),
    city: new FormControl(null)
  })



  orderSubmit():void{
    console.log(this.orders.value)

    this._CheckoutService.checkOutOrder(this.cartId,this.orders.value).subscribe({
      next:(res)=>{
        console.log(res)
        if(res.status === 'success'){
          window.open(res.session.url,'_self')
        }
      }
    })
  }
}
