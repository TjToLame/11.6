// ES2015 Object Destructuring
const { a, b } = obj.numbers;

// ES2015 One-Line Array Swap
[arr[0], arr[1]] = [arr[1], arr[0]];

// raceResults
const raceResults = ([first, second, third, ...rest]) => ({ first, second, third, rest });

// Object Destructuring 1
// numPlanets = 8
// yearNeptuneDiscovered = 1846

// Object Destructuring 2
// discoverYears = { yearNeptuneDiscovered: 1846, yearMarsDiscovered: 1659 }

// Object Destructuring 3
// getUserData({firstName: "Alejandro", favoriteColor: "purple"}) = "Your name is Alejandro and you like purple"
// getUserData({firstName: "Melissa"}) = "Your name is Melissa and you like green"
// getUserData({}) = "Your name is undefined and you like green"

// Array Destructuring 1
// first = "Maya"
// second = "Marisa"
// third = "Chi"

// Array Destructuring 2
// raindrops = "Raindrops on roses"
// whiskers = "whiskers on kittens"
// aFewOfMyFavoriteThings = ["Bright copper kettles", "warm woolen mittens", "Brown paper packages tied up with strings"]

// Array Destructuring 3
// numbers = [10, 30, 20]