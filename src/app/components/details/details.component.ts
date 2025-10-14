import { resolve } from 'node:path';
import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductsService } from '../../core/services/products.service';
import { Subscription } from 'rxjs';
import { IProduct } from '../../core/interfaces/iproduct';
import { UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [UpperCasePipe],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css'
})
export class DetailsComponent implements OnInit,OnDestroy {

  private readonly _ActivatedRoute = inject(ActivatedRoute)
  private readonly _ProductsService = inject(ProductsService)
  getSpecificProduct!: Subscription;
  detailsProdcut: IProduct | null = null

  ngOnInit(): void {
    this._ActivatedRoute.paramMap.subscribe({
      next:(p) => {
        let productId = p.get('id')

        // get prodcut with id

        this._ProductsService.getSpecificProduct(productId).subscribe({
          next:(res) => {
            this.detailsProdcut = res.data
          }
        })
      }
    })
  }



  ngOnDestroy(): void {
    // unsubscribe product
    this.getSpecificProduct?.unsubscribe();
  }
}
