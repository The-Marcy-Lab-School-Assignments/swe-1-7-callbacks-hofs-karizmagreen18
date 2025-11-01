// Create callback functions for Higher-Order Functions:
const logEachValue = (arr) => {
  arr.forEach((val, i) => console.log(`Value: ${val}, index: ${i}.`))
 };

const makePeopleHappy = (arr) => { 
arr.forEach((val) => val.isHappy = true)
};

const getEvenNumbers = (arr) => {
  return arr.filter(val => val % 2 === 0)
 };

const doubleEveryNumber = (arr) => {
  return arr.map(val => val * 2)
 };

const convertToBooleans = (arr) => {
  return arr.map(val => Boolean(val))
 };

// Create your own Higher Order Functions:
const myForEach = (arr, callback) => { 
  for (let i = 0; i < arr.length; i++) {
    callback(arr[i]);
  } 

};

const myMap = (arr, transform) => {
  let newArr = [];
  for (let i = 0; i < arr.length; i++) {
    newArr.push(transform(arr[i]));
  }
  return newArr;
};

const myFilter = (arr, test) => {
  let newArr = [];
  for (let i = 0; i < arr.length; i++) {
    if (test(arr[i])) {
      newArr.push(arr[i]);
    }
  }
  return newArr;
};


const myFind = (arr, test) => {
  for (let i = 0; i < arr.length; i++) {
    if (test(arr[i])) {
      return arr[i];
    }
  }
};

// Use Array.sort() and provide the correct callback sorting function:
module.exports = {
  logEachValue,
  makePeopleHappy,
  getEvenNumbers,
  doubleEveryNumber,
  convertToBooleans,
  myForEach,
  myMap,
  myFind,
  myFilter,
};
