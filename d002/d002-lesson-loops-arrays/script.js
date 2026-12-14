function collectBargains(prices, maxPrice) {
  const bargains = [];
  for (const price of prices){
   if (price <= maxPrice){
     bargains.push(price);
   }
  }
  return bargains;
}

console.log(collectBargains([12,5,30,8],10));
console.log(collectBargains([12,5,30,8],12));
console.log(collectBargains([12,5,30,8],4));
console.log(collectBargains([],10));


const price = [12,5,30,8];
console.log(collectBargains(prices, 10));
console.log(prices);