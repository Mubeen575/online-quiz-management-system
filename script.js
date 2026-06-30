// =======================
// DATA
// =======================

let questions =
JSON.parse(localStorage.getItem("questions")) || [];

let leaderboard =
JSON.parse(localStorage.getItem("leaderboard")) || [];

let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 30;
let userAnswers = [];
let currentUser = "";

// =======================
// NAVIGATION
// =======================

function showAdminLogin() {
    hideAll();
    document.getElementById("adminLogin").classList.remove("hidden");
}

function showUserLogin() {
    hideAll();
    document.getElementById("userLogin").classList.remove("hidden");
}

function goHome() {
    hideAll();
    document.getElementById("loginSection").classList.remove("hidden");
}

function hideAll() {

    const sections = [
        "loginSection",
        "adminLogin",
        "userLogin",
        "adminDashboard",
        "quizSection",
        "resultSection",
        "leaderboardSection"
    ];

    sections.forEach(id => {
        document.getElementById(id).classList.add("hidden");
    });
}

// =======================
// ADMIN LOGIN
// =======================

function adminLogin() {

    let user =
    document.getElementById("adminUser").value;

    let pass =
    document.getElementById("adminPass").value;

    if(user === "admin" && pass === "1234") {

        hideAll();

        document
        .getElementById("adminDashboard")
        .classList.remove("hidden");

        renderQuestions();

    } else {

        alert(
        "Invalid Credentials\nUsername: admin\nPassword: 1234"
        );
    }
}

// =======================
// ADD QUESTION
// =======================

function addQuestion() {

    let question =
    document.getElementById("question").value;

    let op1 =
    document.getElementById("option1").value;

    let op2 =
    document.getElementById("option2").value;

    let op3 =
    document.getElementById("option3").value;

    let op4 =
    document.getElementById("option4").value;

    let correct =
    document.getElementById("correctAnswer").value;

    if(
        !question ||
        !op1 ||
        !op2 ||
        !op3 ||
        !op4 ||
        correct === ""
    ){
        alert("Fill all fields");
        return;
    }

    questions.push({
        question: question,
        options:[op1,op2,op3,op4],
        correct:Number(correct)
    });

    localStorage.setItem(
        "questions",
        JSON.stringify(questions)
    );

    alert("Question Added Successfully");

    document.getElementById("question").value="";
    document.getElementById("option1").value="";
    document.getElementById("option2").value="";
    document.getElementById("option3").value="";
    document.getElementById("option4").value="";
    document.getElementById("correctAnswer").value="";

    renderQuestions();
}

// =======================
// VIEW QUESTIONS
// =======================

function renderQuestions() {

    let list =
    document.getElementById("questionList");

    if(!list) return;

    list.innerHTML = "";

    questions.forEach((q,index)=>{

        list.innerHTML += `
        <div class="question-card">

            <b>Q${index+1}:</b>
            ${q.question}

            <br><br>

            Correct:
            ${q.options[q.correct]}

            <button
            class="delete-btn"
            onclick="deleteQuestion(${index})">

            Delete

            </button>

        </div>
        `;
    });
}

// =======================
// DELETE QUESTION
// =======================

function deleteQuestion(index){

    if(confirm("Delete Question?")){

        questions.splice(index,1);

        localStorage.setItem(
            "questions",
            JSON.stringify(questions)
        );

        renderQuestions();
    }
}

// =======================
// USER LOGIN
// =======================

function startQuiz(){

    currentUser =
    document.getElementById("userName").value;

    if(currentUser.trim()===""){
        alert("Enter your name");
        return;
    }

    if(questions.length===0){
        alert(
        "No questions available.\nAsk Admin to add questions."
        );
        return;
    }

    hideAll();

    document
    .getElementById("quizSection")
    .classList.remove("hidden");

    document
    .getElementById("welcomeUser")
    .innerText =
    "Welcome, " + currentUser;

    currentQuestion = 0;
    score = 0;
    userAnswers = [];

    loadQuestion();
}

// =======================
// LOAD QUESTION
// =======================

function loadQuestion(){

    let q =
    questions[currentQuestion];

    document
    .getElementById("questionText")
    .innerText =
    q.question;

    let html = "";

    q.options.forEach((option,index)=>{

        html += `
        <div class="option">

            <input
            type="radio"
            name="answer"
            value="${index}">

            ${option}

        </div>
        `;
    });

    document
    .getElementById("optionsContainer")
    .innerHTML = html;

    updateProgress();

    startTimer();
}

// =======================
// TIMER
// =======================

function startTimer(){

    clearInterval(timer);

    timeLeft = 30;

    document
    .getElementById("timer")
    .innerText =
    "⏳ " + timeLeft;

    timer = setInterval(()=>{

        timeLeft--;

        document
        .getElementById("timer")
        .innerText =
        "⏳ " + timeLeft;

        if(timeLeft===0){

            clearInterval(timer);

            nextQuestion();
        }

    },1000);
}

// =======================
// PROGRESS BAR
// =======================

function updateProgress(){

    let progress =
    ((currentQuestion+1)
    /questions.length)
    *100;

    document
    .getElementById("progressBar")
    .style.width =
    progress + "%";
}

// =======================
// NEXT QUESTION
// =======================

function nextQuestion(){

    clearInterval(timer);

    let selected =
    document.querySelector(
    'input[name="answer"]:checked'
    );

    let answer = -1;

    if(selected){

        answer =
        Number(selected.value);

        if(
            answer ===
            questions[currentQuestion].correct
        ){
            score++;
        }
    }

    userAnswers.push(answer);

    currentQuestion++;

    if(
        currentQuestion <
        questions.length
    ){
        loadQuestion();
    }
    else{
        showResult();
    }
}

// =======================
// RESULT
// =======================

function showResult(){

    hideAll();

    document
    .getElementById("resultSection")
    .classList.remove("hidden");

    let percentage =
    (
        score /
        questions.length
    ) * 100;

    document
    .getElementById("scoreDisplay")
    .innerText =
    `Score: ${score}/${questions.length}`;

    document
    .getElementById("percentageDisplay")
    .innerText =
    `Percentage: ${percentage.toFixed(2)}%`;

    let reviewHTML = "";

    questions.forEach((q,index)=>{

        let correct =
        userAnswers[index]
        ===
        q.correct;

        reviewHTML += `
        <div class="review-card">

        <h4>${q.question}</h4>

        <p>
        Your Answer:
        ${
        userAnswers[index]===-1
        ?
        "Not Answered"
        :
        q.options[userAnswers[index]]
        }
        </p>

        <p>
        Correct Answer:
        ${q.options[q.correct]}
        </p>

        <p class="${
            correct
            ?
            "correct"
            :
            "wrong"
        }">

        ${
            correct
            ?
            "✅ Correct"
            :
            "❌ Wrong"
        }

        </p>

        </div>
        `;
    });

    document
    .getElementById("answerReview")
    .innerHTML =
    reviewHTML;

    saveLeaderboard(
        currentUser,
        percentage
    );
}

// =======================
// LEADERBOARD
// =======================

function saveLeaderboard(
    name,
    percentage
){

    leaderboard.push({
        name:name,
        percentage:percentage
    });

    leaderboard.sort(
    (a,b)=>
    b.percentage -
    a.percentage
    );

    localStorage.setItem(
        "leaderboard",
        JSON.stringify(leaderboard)
    );

    renderLeaderboard();
}

function renderLeaderboard(){

    let board =
    document.getElementById("leaderboard");

    if(!board) return;

    board.innerHTML = "";

    leaderboard.forEach((user,index)=>{

        board.innerHTML += `
        <div class="leaderboard-item">

        <span>
        #${index+1}
        ${user.name}
        </span>

        <span>
        ${user.percentage.toFixed(2)}%
        </span>

        </div>
        `;
    });

    document
    .getElementById("leaderboardSection")
    .classList.remove("hidden");
}

// =======================
// RESTART
// =======================

function restartQuiz(){

    location.reload();
}

// =======================
// LOGOUT
// =======================

function logout(){

    goHome();
}

// =======================
// DARK MODE
// =======================

function toggleTheme(){

    document.body
    .classList.toggle("dark-mode");
}