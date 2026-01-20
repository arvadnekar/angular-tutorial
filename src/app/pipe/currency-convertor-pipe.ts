import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'currencyConvertor',
})
export class CurrencyConvertorPipe implements PipeTransform {

  transform(value: number, ...args: unknown[]): number {
  if (args.length > 0) {
    const rate = Number(args[0]); // 👈 convert unknown → number
    return value * rate;
  }
  return value * 85;
}
}
