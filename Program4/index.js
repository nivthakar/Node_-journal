// Command-Line Argument Reader Access and display command-line arguments using process.argv.

console.log("Raw arguments:", process.argv);

// Display only user-provided arguments (excluding node and script paths)
const userArgs = process.argv.slice(2);
console.log("User arguments:", userArgs);

// Display arguments with positions
if (userArgs.length === 0) {
  console.log("No arguments provided.");
} else {
  userArgs.forEach((arg, index) => {
    console.log(`Argument ${index + 1}: ${arg}`);
  });
}