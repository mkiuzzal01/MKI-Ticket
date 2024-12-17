//utility function
function getElement(elementID) {
  const getElementID = document.getElementById(elementID);
  return getElementID;
}

function getElementValue(elementID) {
  const getElement = document.getElementById(elementID);
  const element = getElement.innerText;
  const newElement = parseInt(element);
  return newElement;
}

function setElementValue(elementID, value) {
  const getElement = document.getElementById(elementID);
  getElement.innerText = value;
}

function setBackgroundColor(selectedSeat) {
  const seat = getElement(selectedSeat);
  seat.classList.add("bg-[#1DD100]");
}

function append() {
  const getID = getElement("append");
  const newElement = document.createElement("td");
  getID.append(newElement);
}
//==============================================================

// Define the setTotalSeatNumber function
function setTotalSeatNumber() {
  const initialNumber = getElementValue("initial-total-seat");
  const newNumber = initialNumber - 1;
  const newSeat = 40 - newNumber;
  setElementValue("initial-total-seat", newNumber);
