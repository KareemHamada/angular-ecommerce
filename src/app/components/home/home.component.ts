import {
  AfterViewInit,
  Component,
  inject,
  OnDestroy,
  OnInit,
} from '@angular/core';
import { ProductsService } from '../../core/services/products.service';
import { IProduct } from '../../core/interfaces/iproduct';
import { Subscription } from 'rxjs';
import { CategoriesService } from '../../core/services/categories.service';
import { ICategory } from '../../core/interfaces/icategory';
import { RouterLink } from '@angular/router';
import { SearchPipe } from '../../core/pipes/search.pipe';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../core/services/cart.service';
import { ToastrService } from 'ngx-toastr';
import { NgxSpinnerService } from 'ngx-spinner';

declare var $: any;

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink,SearchPipe,FormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements OnInit, OnDestroy,AfterViewInit {
  ngAfterViewInit(): void {
    setTimeout(() => {
      const el = $('.slide-1');
      if (!el.hasClass('slick-initialized')) {
        el.slick({
          dots: true,
          infinite: true,
          speed: 500,
          fade: true,
          cssEase: 'linear',
          autoplay: true,
          autoplaySpeed: 4000,
          arrows: false,
        });
      }
    });
  }

  private readonly _ProductsService = inject(ProductsService);
  private readonly _CategoriesService = inject(CategoriesService);
  private readonly _CartService = inject(CartService);
  private readonly _ToastrService = inject(ToastrService);
  private readonly _NgxSpinnerService = inject(NgxSpinnerService);

  productsList: IProduct[] = [];
  getAllProductsSub!: Subscription;

  categoriesList: ICategory[] = [];
  getAllCategoriesSub!: Subscription;

  text : string = ""

  ngOnInit(): void {
    // get all products
    this.getAllProductsSub = this._ProductsService.getAllProducts().subscribe({
      next: (res) => {
        this.productsList = res.data;
      }
    });

    // get all categories
    this.getAllCategoriesSub = this._CategoriesService
      .getAllCategoriess()
      .subscribe({
        next: (res) => {
          this.categoriesList = res.data;
            // Wait for DOM to render
          setTimeout(() => {
          const el = $('.slide-3');
          if (!el.hasClass('slick-initialized') && this.categoriesList.length > 0) {
            el.slick({
              slidesToShow: 3,
              slidesToScroll: 1,
              autoplay: true,
              dots: true,
              arrows: false,
              responsive: [
                { breakpoint: 992, settings: { slidesToShow: 2 } },
                { breakpoint: 576, settings: { slidesToShow: 1 } },
              ],
            });
          }
        }, 100); // <- give DOM time to render
         
        }
      });
  }

  ngOnDestroy(): void {
    // unsubscribe products
    this.getAllProductsSub?.unsubscribe();

    // unsubscribe categories
    this.getAllCategoriesSub?.unsubscribe();
  }


  addToCart(id : string):void{
    this._CartService.addProductToCart(id).subscribe({
      next:(res) => {
        console.log((res));
        this._CartService.cartNumber.next(res.numOfCartItems);
        this._ToastrService.success(res.message)
      }

    })
  }
}
