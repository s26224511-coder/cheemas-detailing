// RULE a: welcome popup. Only index.html loads this file, so it only shows on the top page.
window.onload = function () {
  alert("Welcome to CHEEMAS DETAILING! Scroll down to get a free instant quote for your car.");
};

// RULE c: my own function. Runs when the "Get My Quote" button is clicked.
function getQuote() {
  // 1. Read what the user typed or picked
  var name = document.getElementById("customerName").value.trim();
  var size = parseFloat(document.getElementById("carSize").value);
  var base = parseInt(document.getElementById("package").value);
  var veryDirty = document.getElementById("veryDirty").checked;
  var result = document.getElementById("quoteResult");

  // 2. Check the user typed a name
  if (name === "") {
    result.textContent = "Please type your name first!";
    return;
  }

  // 3. Calculate the price
  var total = Math.round(base * size);
  if (veryDirty) {
    total = total + 3000;
  }

  // 4. Show the answer on the page
  result.textContent = "Hi " + name + "! Your estimated price is \u00A5" + total.toLocaleString() + ". Contact us to book your slot!";
}
