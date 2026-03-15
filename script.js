
const questions = [

    {
        question : "Which planet is known as the Red Planet?",
    
        answers : [
            {text : "Mars" , correct : true},
            {text : "Venus" , correct : false},
            {text : "Jupiter" , correct : false},
            {text : "Saturn" , correct : false},
        ]
    },

    {
        question : "Which is the tallest animal in the world?",
        answers : [
            {text : "Elephant" , correct : false},
            {text : "Giraffe" , correct : true},
            {text : "Zebra" , correct : false},
            {text : "Lion" , correct : false},
        ]
    },

    {
        question : "How many colors are there in a rainbow?",
        answers : [
            {text : "5" , correct : false},
            {text : "6" , correct : false},
            {text : "7" , correct : true},
            {text : "8" , correct : false},
        ]
    },

    {
        question : "Which ocean is the largest in the world?",
        answers : [
            {text : "Atlantic" , correct : false},
            {text : "Indian" , correct : false},
            {text : "Arctic" , correct : false},
            {text : "Pacific" , correct : true},
        ]
    },

    {
        question : "Who painted the Mona Lisa?",
        answers : [
            {text : "Van Gogh" , correct : false},
            {text : "Picasso" , correct : false},
            {text : "Da Vinci" , correct : true},
            {text : "Monet" , correct : false},
        ]
    },

    {
        question : "What is the capital of France?",
        answers : [
            {text : "Rome" , correct : false},
            {text : "Madrid" , correct : false},
            {text : "Berlin" , correct : false},
            {text : "Paris" , correct : true},
        ]
    },

    {
        question : "Which gas do humans need to breathe to survive?",
        answers : [
            {text : "Nitrogen" , correct : false},
            {text : "Carbon Dioxide" , correct : false},
            {text : "Oxygen" , correct : true},
            {text : "Helium" , correct : false},
        ]
    },

    {
        question : "How many continents are there on Earth?",
        answers : [
            {text : "5" , correct : false},
            {text : "6" , correct : false},
            {text : "7" , correct : true},
            {text : "8" , correct : false},
        ]
    },

    {
        question : "Which is the smallest country in the world?",
        answers : [
            {text : "Monaco" , correct : false},
            {text : "Vatican City" , correct : true},
            {text : "Malta" , correct : false},
            {text : "Maldives" , correct : false},
        ]
    },

    {
        question : "What is the boiling point of water?",
        answers : [
            {text : "90°C" , correct : false},
            {text : "100°C" , correct : true},
            {text : "110°C" , correct : false},
            {text : "120°C" , correct : false},
        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-btn");
const nextButton = document.getElementById("next-btn");

let currentQuestionIdx = 0;
let score = 0;

function startQuiz(){
    currentQuestionIdx = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion(){

    resetState();

    let currentQuestion = questions[currentQuestionIdx];
    let questionNo = currentQuestionIdx + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer =>{

        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");

        answerButtons.appendChild(button);

        if(answer.correct){
            button.dataset.correct = answer.correct;
        }

        button.addEventListener("click",selectAnswer);//function reference
    });
}


function resetState(){

    nextButton.style.display = "none";

    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}


function selectAnswer(e){

    const selectBtn = e.target;
    const isCorrect = (selectBtn.dataset.correct === "true");

    if(isCorrect){

        selectBtn.classList.add("correct");
        score++;

    }else{

        selectBtn.classList.add("incorrect");

    }

    Array.from(answerButtons.children).forEach(button =>{//converting answerButtons.children "html collection" to "array"

        //answerButtons.children is "Html Collection" not a "array"
        
        if(button.dataset.correct === "true"){

            button.classList.add("correct");

        }

        button.disabled = "true";

    });

    nextButton.style.display = "block";

}

function showScore(){

    resetState();

    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;

    nextButton.innerHTML = "Play Again";

    nextButton.style.display = "block";
}

function handleNextButton(){

    currentQuestionIdx++;

    if(currentQuestionIdx < questions.length){
        showQuestion();
    }else{
        showScore();
    }
}

nextButton.addEventListener("click",()=>{

    if(currentQuestionIdx < questions.length){

        handleNextButton();

    }else{

        startQuiz();//This runs when "play again" button appears

    }

});

startQuiz();
