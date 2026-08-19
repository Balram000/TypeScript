

let value: string | number;

value = "Balram"; 
value = 100;      


let userId: string | number;

userId = 101;
userId = "user-101";


let data: string | number | boolean;

data = "Hello"; 
data = 100;     
data = true;    


let status: "loading" | "success" | "error";

status ='loading';
status ='success';


 /// Type Narrowing

 function printValue(value: string | number) {
    if (typeof value === "string") {
      console.log(value.toUpperCase());
    }
  
    if (typeof value === "number") {
      console.log(value.toFixed(2));
    }
  }


  //Type Guard



  function print(value: string | number) {
    if (typeof value === "string") {
      console.log("String:", value);
    } else {
      console.log("Number:", value);
    }
  }



  function processData(data: string | number) {
    if (typeof data === "string") {
      return data.toUpperCase();
    }
  
    return data * 2;
  }


   // Exhaustive handling

   type Status = "loading" | "success" | "error";

   function handleStatus(status: Status) {
    if (status === "loading") {
      console.log("Loading...");
    } else if (status === "success") {
      console.log("Success!");
    } else if (status === "error") {
      console.log("Error!");
    }
  }