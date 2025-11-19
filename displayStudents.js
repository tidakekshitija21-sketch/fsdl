const fs = require('fs');

// Step 1: Read the JSON file
fs.readFile('student.json', 'utf8', (err, data) => {
  if (err) {
    console.error("Error reading file:", err);
    return;
  }

  try {
    // Step 2: Parse JSON data
    const students = JSON.parse(data);

    // Step 3: Display the student list
    console.log("List of Students:");
    students.forEach(student => {
      console.log(`ID: ${student.id}, Name: ${student.name}, Age: ${student.age}, Course: ${student.course}`);
    });
  } catch (parseErr) {
    console.error("Error parsing JSON:", parseErr);
  }
});
