// Create the school object with three properties: name, "average class size", and mascot
const school = {
  name: "Knight Moves Academy",
  "average class size": 25,
  mascot: "Knight"
};

// Assign the innerHTML of the element with id 'result' to the specified string
document.getElementById('result').innerHTML = `${school.name} has an average class size of ${school["average class size"]} and their mascot is a ${school.mascot}`;
