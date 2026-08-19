let drink ="balram"

let cups = Math.random() >0.5 ?10 : 5 ;

let channelName :"chaiaurcode"
 // chaiFalvour =1233  inference

let chaiFalvour:string =" masala chai"
 chaiFalvour = "ginger chai"

 //annotations

 let chaiorder :boolean =true ;



 
  // in  


  type Ad = {
    name: string;
    permissions: string[];
  };
  
  type Users = {
    name: string;
  };


  function handles(person: Ad | Users) {
    if ("permissions" in person) {
      console.log(person.permissions);
    } else {
      console.log(person.name);
    }
  }
