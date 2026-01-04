const quiz = [
    {
        q: "What is 2 + 1?",
        o: ["1", "2", "3", "4"],
        a: "3"
    },
    {
        q: "Which language runs in browser?",
        o: ["Java", "C", "Python", "JavaScript"],
        a: "JavaScript"
    }
];

let index = 0;
let score = 0;
let time = 10;
let timer;
let totalTime = 0;

function startQuiz() {
    document.getElementById("startScreen").classList.add("hide");
    document.getElementById("quizScreen").classList.remove("hide");
    loadQuestion();
}

function loadQuestion() {
    resetTimer();
    startTimer();

    document.getElementById("qCount").innerText =
        `Q ${index + 1}/${quiz.length}`;
    document.getElementById("question").innerText = quiz[index].q;

    let options = "";
    quiz[index].o.forEach(opt => {
        options += `<label><input type="radio" name="opt" value="${opt}"> ${opt}</label>`;
    });

    document.getElementById("options").innerHTML = options;
}

function startTimer() {
    timer = setInterval(() => {
        time--;
        totalTime++;
        document.getElementById("timer").innerText = time;

        if (time === 0) nextQuestion();
    }, 1000);
}

function resetTimer() {
    clearInterval(timer);
    time = 10;
    document.getElementById("timer").innerText = time;
}

function nextQuestion() {
    clearInterval(timer);

    let selected = document.querySelector('input[name="opt"]:checked');
    if (selected && selected.value === quiz[index].a) score++;

    index++;

    if (index < quiz.length) loadQuestion();
    else showResult();
}

function showResult() {
    document.getElementById("quizScreen").classList.add("hide");
    document.getElementById("resultScreen").classList.remove("hide");

    document.getElementById("total").innerText = quiz.length;
    document.getElementById("correct").innerText = score;
    document.getElementById("wrong").innerText = quiz.length - score;
    document.getElementById("time").innerText = totalTime;
}
