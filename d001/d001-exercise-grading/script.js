function determineGrade(score) {
  if (score < 0)
    return null
  if (score > 100)
    return null
  if (typeof score !== "number") return null;

  if (score >= 95) return "a+";
  if (score >= 90) return "a";
  if (score >= 80) return "score "+ score + ":b"; 
  if (score >= 70) return "c";
  if (score >= 60) return "d";
  if (score < 60) return "f";
  return null
}

const testScores = [90, 89, 80, 79, 70, 69, 60, 59, -1, 101, "eighty"];

for (const score of testScores) {
  console.log(determineGrade(score));
}

console.log(determineGrade(95));
console.log(determineGrade(94.5));
console.log(determineGrade(89.5));
console.log(determineGrade(59.5));
console.log(determineGrade(100.5));
console.log(determineGrade("85"));

// testing
