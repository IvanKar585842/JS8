const friends = ["Mango", "Poly", "Kiwi", "Ajax"];
let string = "";

for (let i = 0; i < friends.length; i++) {
  string += friends[i];
  if (i < friends.length - 1) {
    string += ", ";
  }
}

console.log(string);


const joinedString = friends.join(", ");
console.log(joinedString);


const cards = ["Card-1", "Card-2", "Card-3", "Card-4", "Card-5"];

const cardToRemove = "Card-3";
const removeIndex = cards.indexOf(cardToRemove);

if (removeIndex !== -1) {
  cards.splice(removeIndex, 1);
}

const cardToInsert = "Card-6";
cards.splice(2, 0, cardToInsert);

const cardToUpdate = "Card-4";
const updateIndex = cards.indexOf(cardToUpdate);

if (updateIndex !== -1) {
  cards.splice(updateIndex, 1, "Updated-Card");
}

console.log(cards);
