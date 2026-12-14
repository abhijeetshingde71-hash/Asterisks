const size = 5;

for (let i = 0; i < size; i++) {
  console.log("* ".repeat(size));
}


// 2
let n = 5;
for (let i = 1; i <= n; i++) {
  console.log("*".repeat(i));
}

// 3

let n = 5;
for (let i = n; i >= 1; i--) {
  console.log("*".repeat(i));
}

// 4

let n = 5;
for (let i = 1; i <= n; i++) {
  console.log(" ".repeat(n - i) + "*".repeat(2 * i - 1));
}

// 5

let n = 5;
for (let i = 1 - n; i < n; i++) {
  let k = n - Math.abs(i);
  console.log(" ".repeat(n - k) + "*".repeat(2 * k - 1));
}

// 6

let n = 5;
for (let i = 1; i <= n; i++) {
  let row = " ".repeat(n - i);
  for (let j = 1; j <= i; j++) row += j;
  for (let j = i - 1; j >= 1; j--) row += j;
  console.log(row);
}


//7

let n = 5;
for (let i = 0; i < n; i++) {
  let row = " ".repeat(n - i - 1);
  let value = 1;
  for (let j = 0; j <= i; j++) {
    row += value + " ";
    value = value * (i - j) / (j + 1);
  }
  console.log(row);
}


// 8

let n = 5;
for (let i = 0; i < n; i++) {
  if (i === 0 || i === n - 1) {
    console.log("*".repeat(n));
  } else {
    console.log("*" + " ".repeat(n - 2) + "*");
  }
}


// 9

let n = 5;
for (let i = 1 - n; i < n; i++) {
  let k = Math.abs(i) + 1;
  console.log(" ".repeat(n - k) + "*".repeat(2 * k - 1));
}

// 10

let width = 13;
for (let i = 1; i <= 3; i++) {
  let row = "";
  for (let j = 1; j <= width; j++) {
    if ((i + j) % 4 === 0 || (i === 2 && j % 4 === 0)) {
      row += "*";
    } else {
      row += " ";
    }
  }
  console.log(row);
}