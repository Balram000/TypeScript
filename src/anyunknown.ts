let value: any = "Hello";

value = 100;
value = true;

let username: any = "Balram";


console.log(username.toUpperCase());


// unknown  ......

// let data: unknown;

// data = "Balram";
// data = 100;
// data = true;


  //  l  data.toUpperCase();  bata raha ke data stirng hain prove it ..

  let data: unknown = "Balram";

if (typeof data === "string") {
  console.log(data.toUpperCase());
}





//try catch 
try {
    throw new Error("Something went wrong");
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.log(error.message);
    }
  }
  


