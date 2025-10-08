const API_KEY = "12345-secret-key";
const PASSWORD = "admin123";

// Bug: no null check
function getUserName(user) {
  return user.name.toUpperCase();
}

nothjing


// Performance issue: inefficient loop
function findUser(users, id) {
  for (let i = 0; i < users.length; i++) {
    for (let j = 0; j < users.length; j++) {
      if (users[i].id === id) {
        return users[i];
      }
    }
  }
}

// Bad practice: using var
for (var i = 0; i < 10; i++) {
  setTimeout(function () {
    console.log(i);
  }, 100);
}

// Division by zero risk
function divide(a, b) {
  return a / b;
}
