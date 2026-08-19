class User {
    login() {
      console.log("User logged in");
    }
  }
  
  class Admin {
    deleteUser() {
      console.log("User deleted");
    }
  }


  function handle(user: User | Admin) {
    if (user instanceof User) {
      user.login();
    } else {
      user.deleteUser();
    }
  }

  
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

