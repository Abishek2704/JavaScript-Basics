//year, month, day, hours, minutes, second, milliseconds

const currentDate = new Date(2025, 6, 16, 17, 26, 38, 93);
console.log(currentDate);

const current = new Date();
const year = current.getFullYear();
const month = current.getMonth();
const day = current.getDay();
const date = current.getDate();
const hour = current.getHours();
const minute = current.getMinutes();
const second = current.getSeconds();
const millSecond = current.getMilliseconds();

console.log(current);
console.log(year);
console.log(month);
console.log(day);
console.log(date);
console.log(hour);
console.log(minute);
console.log(second);
console.log(millSecond);

console.log(current.toDateString());
console.log(current.toISOString());
console.log(current.toLocaleDateString()); 


current.setDate(current.getDate() + 1); 
console.log(current)
