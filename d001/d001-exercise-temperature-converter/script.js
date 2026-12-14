function temperatureConverter(temperature, unit) {
  if (unit === "C" || unit === "c") {
    if (temperature >= -273.15) {
      const fahrenheit = (temperature * 9 / 5) + 32;
      return Math.round(fahrenheit * 100) / 100;
    } else {
      return null;
    }
  } else if (unit === "F" || unit === "f") {
    if (temperature >= -459.67) {
      const celsius = (temperature - 32) * 5 / 9;
      return Math.round(celsius * 100) / 100;
    } else {
      return null;
    }
  } else {
    return null;
  }
}

console.log(temperatureConverter(30, "C"));
console.log(temperatureConverter(90, "F"));
console.log(temperatureConverter(0, "C"));
console.log(temperatureConverter(10, "K"));

console.log(temperatureConverter(100, "c"));
console.log(temperatureConverter(-40, "f"));
console.log(temperatureConverter(-273.15, "C"));
console.log(temperatureConverter(-273.16, "C"));
console.log(temperatureConverter(-460, "F"));
console.log(temperatureConverter("30", "C"));
