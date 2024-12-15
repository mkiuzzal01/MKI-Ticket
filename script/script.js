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
