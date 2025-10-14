import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'search',
  standalone: true
})
export class SearchPipe implements PipeTransform {

  transform(arrayOfObject:any[],value:string): any[] {

    return arrayOfObject.filter((item)=> item.title.toLowerCase().includes(value.toLowerCase()));
  }

}
