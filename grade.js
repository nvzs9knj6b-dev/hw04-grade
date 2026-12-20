// grade.js - grade for a score from 0 to 100, დავალების პირობაშია
const score = 87;
let grade;

if (score >= 91) { grade = "A"; }
  else if (score >= 81) {  grade = "B"; }
  else if (score >= 71) { grade = "C"; }
  else if (score >= 61) { grade = "D"; }
  else if (score >= 51) { grade = "E"; }
  else { grade = "F"; } // სნუ სხვა ყველა შემთხვევაში ნულიდნ 50მde ქულა არის F

//  ტერნალური ოპერატორი> თუ სქორი >=50, სტატუსია passed თუარადა not passed
const status = score >= 51 ? "passed" : "not passed";
let message; 
switch (grade) 
{
case "A": message = "Excellent"; break;
case "B": message = "Very good"; break;
case "C": message = "Good"; break;
case "D": message = "Satisfactory"; break;
case "E": message = "Passed"; break;
default: message = "Failed"; break; 
}

console.log(`Score: ${score} | Grade:  ${grade} | Status: ${status} | ${message}`);