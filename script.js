var revealBtn = document.getElementById("revealBtn");
var resetBtn = document.getElementById("resetBtn");
var resultSection = document.getElementById("result");
var resultText = document.getElementById("resultText");
var meterFill = document.getElementById("meterFill");

var allCards = document.querySelectorAll(".card");

for (var i = 0; i < allCards.length; i++) {
  allCards[i].addEventListener("click", function () {
    var clickedCard = this;
    var groupName = clickedCard.querySelector("input").name;

    var sameGroupCards = document.querySelectorAll(".card");
    for (var j = 0; j < sameGroupCards.length; j++) {
      var inputInThisCard = sameGroupCards[j].querySelector("input");
      if (inputInThisCard.name === groupName) {
        sameGroupCards[j].classList.remove("selected");
      }
    }

    clickedCard.classList.add("selected");
  });
}

revealBtn.addEventListener("click", function () {
  var morning = document.querySelector('input[name="morning"]:checked');
  var afternoon = document.querySelector('input[name="afternoon"]:checked');
  var evening = document.querySelector('input[name="evening"]:checked');

  if (morning === null || afternoon === null || evening === null) {
    alert("Please pick one option from each part of the day first!");
    return;
  }

  resultText.textContent =
    "Your perfect day starts with " + morning.value + ", " +
    "moves into " + afternoon.value + ", " +
    "and winds down with " + evening.value + ". Sounds amazing!";

  resultSection.classList.remove("hidden");
  resultSection.scrollIntoView({ behavior: "smooth", block: "center" });

  var happiness = Math.floor(Math.random() * 26) + 75;

  meterFill.style.width = "0%";
  setTimeout(function () {
    meterFill.style.width = happiness + "%";
  }, 100);
});

resetBtn.addEventListener("click", function () {
  var allInputs = document.querySelectorAll('input[type="radio"]');
  for (var i = 0; i < allInputs.length; i++) {
    allInputs[i].checked = false;
  }

  for (var i = 0; i < allCards.length; i++) {
    allCards[i].classList.remove("selected");
  }

  resultSection.classList.add("hidden");
  meterFill.style.width = "0%";

  window.scrollTo({ top: 0, behavior: "smooth" });
});