import { config } from './../../app.config.server';
import { Observable } from 'rxjs';
import { Component, inject, OnInit } from '@angular/core';
import { CartService } from '../../core/services/cart.service';
import { ICart } from '../../core/interfaces/icart';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CurrencyPipe,FormsModule,RouterLink],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent implements OnInit{
  
  private readonly _CartService = inject(CartService)
  cartDetails : ICart = {} as ICart;
  ngOnInit(): void {
    this._CartService.getProductsCart().subscribe({
      next:(res)=>{
        this.cartDetails = res.data;
        console.log(res.data)
      }

    })
  }


  ensureMinimum(item: any) {
  if (item.count < 1 || !item.count) {
    item.count = 1;
  }
    this.updateCart(item.product._id, item.count);

  }

  removeItem(id:string): void{
    this._CartService.removeProductFromCart(id).subscribe({
      next:(res)=>{
        console.log(res);
        this.cartDetails = res.data;
        this._CartService.cartNumber.next(res.numOfCartItems) 
      }

    })
  }


  updateCart(id: string,count:number):void{
    this._CartService.updateProductQuantitiy(id,count).subscribe({
      next:(res)=>{
        console.log(res.data);
        this.cartDetails = res.data;
      }
    })
  }

  clearCart():void{
    this._CartService.clearCart().subscribe({
      next:(res)=>{
        console.log(res);
        if(res.message == 'success'){
          this.cartDetails = {} as ICart
          this._CartService.cartNumber.next(0) 

        }
        // this.cartDetails = res.data;
      }
    })
  }
}
