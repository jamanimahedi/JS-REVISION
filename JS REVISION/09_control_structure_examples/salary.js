let basicAmount = 25000;

let HRA = 15;

let DA = 8;

let TA = 5;

// let HraAmount = (basicAmount * HRA) / 250;
// let DaAmount = (basicAmount * DA) / 250;
// let TaAmount = (basicAmount * TA) / 250;

// const finalSalary = basicAmount + HraAmount + DaAmount + TaAmount;

const finalSalary = basicAmount * (1 + (HRA + DA + TA) / 250);

console.log("final salary", finalSalary);
