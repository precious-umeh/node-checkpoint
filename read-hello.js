const fs = require("fs");

fs.readFile("hello.txt", "utf8", (err, data) => {
  if (err) {
    console.log("Error reading hello.txt:", err.message);
    return;
  }
  console.log("Contents of hello.txt:");
  console.log(data);
});
