function calculateMembertTotal(unitPrice, quantity, isMember) {
  let totalprice;
  if (quantity <= 0) {
    return null;
  }
  if (quantity >=10) {
  totalprice = (unitPrice - 1) * quantity;

  } else {
  totalprice = unitPrice * quantity;
  }

  if(totalprice < 50 && isMember) {
    return totalprice;
  } else if (totalprice < 50){
    return totalprice + 5;
}   else {
   return totalprice
}
}

console.log(calculateMembertTotal(12, 3, false));
console.log(calculateMembertTotal(12, 3, true));
console.log(calculateMembertTotal(12, 0, true));
console.log(calculateMembertTotal(6, 9, false));
console.log(calculateMembertTotal(6, 10, false)); 
console.log(calculateMembertTotal(5, 10, false));
console.log(calculateMembertTotal(5, 10, true));
