const person = (name, age, work) => {
  return {
    name: name,
    age: age,
    work: work,
    intro : ()=>{
        return `I am ${name} and I am ${age} years old. I am ${work}`
    }
  };
};

const p1 = person("Abishek",21,"Programmer")
console.log(p1);
console.log(p1.intro())




