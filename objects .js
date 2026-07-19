//exer 1 leev 1


let dog = {};
console.log(dog);

dog.name = "Buddy";
dog.legs = 4;
dog.color = "Brown";
dog.age = 3;

dog.bark = function () {
    return "woof woof";
};

console.log("Name:", dog.name);
console.log("Legs:", dog.legs);
console.log("Color:", dog.color);
console.log("Age:", dog.age);
console.log("Bark:", dog.bark());

dog.breed = "German shep";

dog.getDogInfo = function () {
    return `Name: ${this.name}, Breed: ${this.breed}, Color: ${this.color}, Age: ${this.age}, Legs: ${this.legs}`;
};


console.log(dog.getDogInfo());



const users = {
  Alex: {
    email: 'alex@alex.com',
    skills: ['HTML', 'CSS', 'JavaScript'],
    age: 20,
    isLoggedIn: false,
    points: 30
  },
  Asab: {
    email: 'asab@asab.com',
    skills: ['HTML', 'CSS', 'JavaScript', 'Redux', 'MongoDB', 'Express', 'React', 'Node'],
    age: 25,
    isLoggedIn: false,
    points: 50
  },
  Brook: {
    email: 'daniel@daniel.com',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Redux'],
    age: 30,
    isLoggedIn: true,
    points: 50
  },
  Daniel: {
    email: 'daniel@alex.com',
    skills: ['HTML', 'CSS', 'JavaScript', 'Python'],
    age: 20,
    isLoggedIn: false,
    points: 40
  },
  John: {
    email: 'john@john.com',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Redux', 'Node.js'],
    age: 20,
    isLoggedIn: true,
    points: 50
  },
  Thomas: {
    email: 'thomas@thomas.com',
    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
    age: 20,
    isLoggedIn: false,
    points: 40
  },
  Paul: {
    email: 'paul@paul.com',
    skills: ['HTML', 'CSS', 'JavaScript', 'MongoDB', 'Express', 'React', 'Node'],
    age: 20,
    isLoggedIn: false,
    points: 40
  }
}

//1
let maxSkills = 0;
let person = "";

for (let user in users) {
    if (users[user].skills.length > maxSkills) {
        maxSkills = users[user].skills.length;
        person = user;
    }
}

console.log(person);
console.log("Skills:", maxSkills);


//2
let loggedIn = 0;
let highPoints = 0;

for (let user in users) {
    if (users[user].isLoggedIn) {
        loggedIn++;
    }

    if (users[user].points >= 50) {
        highPoints++;
    }
}

console.log("Logged In Users:", loggedIn);
console.log("Users with 50+ points:", highPoints);

//3
for (let user in users) {
    let skills = users[user].skills;

    if (
        skills.includes("MongoDB") &&
        skills.includes("Express") &&
        skills.includes("React") &&
        (skills.includes("Node") || skills.includes("Node.js"))
    ) {
        console.log(user);
    }
}
 
//4
let newUsers = {
    ...users,
    Sanga: {
        email: "sanga@gmail.com",
        skills: ["HTML", "CSS", "JavaScript"],
        age: 21,
        isLoggedIn: false,
        points: 0
    }
};

console.log(newUsers);
console.log(users); // Original object is unchanged



//5
let keys = Object.keys(users);

console.log(keys);



//6
let values = Object.values(users);

console.log(values);



//7
const countries = {
    Finland: {
        capital: "Helsinki",
        population: 5540720,
        languages: ["Finnish", "Swedish"]
    },
    Sweden: {
        capital: "Stockholm",
        population: 10353442,
        languages: ["Swedish"]
    }
};
for (let country in countries) {
    console.log("Country:", country);
    console.log("Capital:", countries[country].capital);
    console.log("Population:", countries[country].population);
    console.log("Languages:", countries[country].languages.join(", "));
    console.log("----------------");
}



//Exercises: Level 3
//1-Create an object literal called personAccount.
const personAccount = {
    firstName: "Sumugan",
    lastName: "Kirupakaran",

    incomes: [
        {
            description: "Salary",
            amount: 70000
        },
        {
            description: "Freelance",
            amount: 40000
        }
    ],

    expenses: [
        {
            description: "Food",
            amount: 5000
        },
        {
            description: "Transport",
            amount: 2000
        }
    ],

    totalIncome: function () {
        let total = 0;

        for (let income of this.incomes) {
            total += income.amount;
        }

        return total;
    },


    totalExpense: function () {
        let total = 0;

        for (let expense of this.expenses) {
            total += expense.amount;
        }

        return total;
    },


    accountInfo: function () {
        return `
        Name: ${this.firstName} ${this.lastName}
        Total Income: ${this.totalIncome()}
        Total Expense: ${this.totalExpense()}
        Balance: ${this.accountBalance()}
        `;
    },


    addIncome: function (description, amount) {
        this.incomes.push({
            description: description,
            amount: amount
        });
    },


    addExpense: function (description, amount) {
        this.expenses.push({
            description: description,
            amount: amount
        });
    },


    accountBalance: function () {
        return this.totalIncome() - this.totalExpense();
    }
};



console.log(personAccount.totalIncome());

console.log(personAccount.totalExpense());

personAccount.addIncome("Bonus", 5000);

personAccount.addExpense("Shopping", 3000);

console.log(personAccount.accountInfo());