let users = ["Alice", "Bob", "Charlie", "David", "Elon", "Frankie", "Zero"];

let newUsers = users.map(user => {
  return user.replace(/[a-z]/gi, char => {
    if (char === 'z') {
      return 'a';
    }
    if (char === 'Z') {
      return 'A';
    }
    return String.fromCharCode(char.charCodeAt(0) + 1);
  });
});

console.log(newUsers);