import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Iproduct } from 'src/app/models/product';
import { ProductService } from 'src/app/services/product.service';
import { SnakbarService } from 'src/app/services/snakbar.service';

@Component({
  selector: 'app-prd-form',
  templateUrl: './prd-form.component.html',
  styleUrls: ['./prd-form.component.scss']
})
export class PrdFormComponent implements OnInit {

  @ViewChild('prdform') prdform!: NgForm
  constructor(
    private prdservice: ProductService,
    private snakbar: SnakbarService
  ) { }

  ngOnInit(): void {
  }

  addproduct() {
    if (this.prdform.valid) {
      let obj: Iproduct = {
        ...this.prdform.value, pId: Date.now().toString()
      }
      this.prdservice.addproduct(obj).subscribe(res => {
        this.snakbar.OpenSnakbar(res.msg)
        this.prdform.reset()
      })
    }
  }
}
