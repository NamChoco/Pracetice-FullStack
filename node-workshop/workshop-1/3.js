let users = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 17 },
  { name: "Charlie", age: 30 },
  { name: "David", age: 15 }
]
// filter
var group1 = users.filter(u => u.age > 20);
var group2 = users.filter(u => u.age <= 20);

// check
// console.log(group1)
// console.log(group2)

// reduce
var old = group1.reduce((cur, next) => cur + next.age, 0)
var child = group2.reduce((cur, next) => cur + next.age, 0)

// check
// console.log(old)
// console.log(child)

var result = {
    groupChile: group2,
    groupOld: group1,
    sumChild: child,
    sumOld: old
}

console.log(result)