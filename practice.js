/*Define a Clothing class with properties name, color, material, and isDirty.
isDirty should always be false at instantiation of an object.
Add a describe() method that prints a statement using the values stored in the object's other properties.
 The statement should read differently depending on whether the clothing item is dirty or not.
Add a wear() method outside the constructor that changes the value of isDirty and prints a notification.
Add a launder() method outside the constructor that changes the value of isDirty and prints a notification.
Instantiate at least 3 different kinds of clothing with unique properties.
Use the describe() method to print descriptions of each clothing item.
Use the wear() method on two of the clothing items.
Use the launder() method on one of the dirty clothing items and describe() it again.*/

class Clothing{

  constructor(name, color, material){
    this.name = name;
    this.color = color;
    this.material = material;
    this.isDirty = false;

    this.describe = function(){
      if(this.isDirty){
        console.log(`${this.name} is ${this.color} and is made out of ${this.material} and is dirty.`);
      }
      else {
        console.log(`${this.name} is ${this.color} and is made out of ${this.material} and is clean.`);
      }
    }
  }
  
  wear(){
    this.isDirty = true;
    console.log(`Your ${this.color} ${this.name} is now dirty.`);
  }

  launder(){
    this.isDirty = false;
    console.log(`Your ${this.color} ${this.name} has been cleaned.`);
  }

}

let pants = new Clothing("Work pants", "Blue", "Denim");
let newShirt = new Clothing("Polo Shirt", "Pink", "Silk");
let oldShirt = new Clothing("T-shirt", "Black" ,"Cotton");
pants.describe();
newShirt.describe();
oldShirt.describe();
console.log("---------------------------");
pants.wear();
newShirt.wear();
console.log("---------------------------");
pants.launder();
pants.describe();