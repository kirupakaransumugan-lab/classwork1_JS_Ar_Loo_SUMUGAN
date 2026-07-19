//Objects ulla irukka array
//1, 2
let mixedDataTypes = [
    "Sumo",
    22,
    true,
    null,
    { country: "Sri Lanka" },
    [1, 2, 3]
];

console.log(mixedDataTypes.length);

//3
let itCompanies = [
    "Facebook",
    "Google",
    "Microsoft",
    "Apple",
    "IBM",
    "Oracle",
    "Amazon"
];

//4
console.log(itCompanies);

//5
console.log(itCompanies.length);

//6
console.log(itCompanies[0]);

console.log(itCompanies[Math.floor(itCompanies.length / 2)]);

console.log(itCompanies[itCompanies.length - 1]);

//7
for (let company of itCompanies) {
    console.log(company);
}

//8
for (let company of itCompanies) {
    console.log(company.toUpperCase());
}

//9
console.log(
    itCompanies.slice(0, -1).join(", ") +
    " and " +
    itCompanies[itCompanies.length - 1] +
    " are big IT companies."
);

//10
let company = "Google";

if (itCompanies.includes(company)) {
    console.log(company);
} else {
    console.log("Company is not found");
}



// leve2 exxer 1
