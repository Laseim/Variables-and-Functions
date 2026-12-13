
function formatFullName(firstName, lastName) {
  if (!firstName || !lastName) {
    return "Invalid name input.";
  }

  firstName = firstName.trim().charAt(0).toUpperCase() +
              firstName.trim().slice(1).toLowerCase();

  lastName = lastName.trim().charAt(0).toUpperCase() +
             lastName.trim().slice(1).toLowerCase();

  return `${lastName}, ${firstName}`;
}

console.log(formatFullName("john", "doe"));
console.log(formatFullName("JANE", "SMITH"));
console.log(formatFullName("john", ""));



function calculateTotalCost(price, quantity, taxRate) {
  if (
    typeof price !== "number" ||
    typeof quantity !== "number" ||
    typeof taxRate !== "number" ||
    !Number.isFinite(price) ||
    !Number.isFinite(quantity) ||
    !Number.isFinite(taxRate)
  ) {
    return "Invalid input.";
  }

  const totalCost = (price * quantity) * (1 + taxRate);

  return totalCost;
}

console.log(calculateTotalCost(20, 3, 0.07));
console.log(calculateTotalCost(15, 2, 0.08));
console.log(calculateTotalCost("20", 3, 0.07));



function checkEligibility(age, isEmployed) {

  if (age <= 18) {
    return "Not eligible.";
  } 
  else if (age > 18 && isEmployed === true) {
    return "Eligible.";
  } 
  else if (age > 18 && isEmployed === false) {
    return "Conditionally eligible.";
  }

  return "Invalid input.";
}

console.log(checkEligibility(25, true));
console.log(checkEligibility(25, false));
console.log(checkEligibility(18, true));



function calculateTotalCost(price, quantity, taxRate, discount = 0) {

  if (
    typeof price !== "number" ||
    typeof quantity !== "number" ||
    typeof taxRate !== "number" ||
    typeof discount !== "number" ||
    !Number.isFinite(price) ||
    !Number.isFinite(quantity) ||
    !Number.isFinite(taxRate) ||
    !Number.isFinite(discount) ||
    price < 0 ||
    quantity < 0 ||
    taxRate < 0 ||
    discount < 0
  ) {
    return "Invalid input.";
  }

  const subtotal = (price * quantity) - discount;

  if (subtotal < 0) {
    return "Invalid input.";
  }

  const totalCost = subtotal * (1 + taxRate);

  return totalCost;
}

// Without a discount
console.log(calculateTotalCost(20, 3, 0.07));

// With a discount
console.log(calculateTotalCost(20, 3, 0.07, 10));

// no discount 
console.log(calculateTotalCost(15, 2, 0.08));
