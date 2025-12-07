// setInterval will be executed for every time with the specified time
const intervalId = setInterval(
  () => console.log("This function will be executed every two seconds"),
  2000
);

// setTimeOut - It will execute the code after the specified time
setTimeout(() => {
  console.log("This function wil be executed after 5 seconds");
}, 5000);

//clearInterval - used to stop the setInterval after some specified time 
setTimeout(()=>{
    clearInterval(intervalId); 
    console.log("This method will stop the setInterval after 10 seconds")
},10000); 
