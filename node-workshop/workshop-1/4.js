let users = [ "Alice", "Bob", "Charlie", "David", "Elon", "Frankie", "Zero" ]

let result = users.map(n => n.replace(/(a)|(e)|(i)|(o)|(u)/gi, ""))

console.log(result)