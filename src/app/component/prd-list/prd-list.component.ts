import { Component, OnInit } from '@angular/core';
import { IEnumProduct, Iproduct } from 'src/app/models/product';
import { ProductService } from 'src/app/services/product.service';
import { SnakbarService } from 'src/app/services/snakbar.service';

@Component({
  selector: 'app-prd-list',
  templateUrl: './prd-list.component.html',
  styleUrls: ['./prd-list.component.scss']
})
export class PrdListComponent implements OnInit {

  prodata! : Array<Iproduct>
  status = IEnumProduct
  constructor(
    private prdservice : ProductService,
    private snakbar : SnakbarService
  ) { }

  ngOnInit(): void {
    this.prdservice.getdata().subscribe(res => {
      this.prodata = res
    })
  }

  trafun(ind : number, pro : Iproduct){
    return pro.pId
  }

  onstatuschange(id : string, status : IEnumProduct){
    this.prdservice.onstatuschange(id , status).subscribe(res => {
      this.snakbar.OpenSnakbar(res)
    })
  }
}
