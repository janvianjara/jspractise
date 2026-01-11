function createDiscount(discountPercent ) {
  return function (price ) {
    let a = price - (price * discountPercent) / 100;
    return a;
      console.log(a);
  };
}

const discount10 = createDiscount(10);
console.log(discount10(200)); 

const discount20 = createDiscount(20);
console.log(discount20(500)); 