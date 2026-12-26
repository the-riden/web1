function checkQuiz() {
  var form = document.quizForm;
  var questions = [form.q0, form.q1, form.q2, form.q3, form.q4,
                   form.q5, form.q6, form.q7, form.q8, form.q9];
  var answers = ["Shirou Emiya", "The Holy Grail", "Three", "Artoria Pendragon", "Archer",
                 "Assassin", "Type-Moon", "Fate/Zero", "Rome", "Miyamoto Musashi"];
  var score = 0;
  var answered = 0;
  for (var i = 0; i < 10; i++) {
    for (var j = 0; j < 3; j++) {
      if (questions[i][j].checked) {
        answered++;
        if (questions[i][j].value == "1") {
          score++;
        }
      }
    }
  }
  if (answered < 10) {
    alert("Please answer all the questions.");
  } else {
    var text = "Your score: " + score + " / 10\n\nCorrect answers:\n";
    for (var k = 0; k < 10; k++) {
      text = text + (k + 1) + ". " + answers[k] + "\n";
    }
    document.getElementById("result").value = text;
  }
}
