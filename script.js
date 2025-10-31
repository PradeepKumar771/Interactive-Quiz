document.addEventListener('DOMContentLoaded', () => {
    const quizData = [
        { question: "What does the '===' operator check for in JavaScript?", options: ["Value only", "Reference only", "Value and type", "Type only"], correct: 2, marks: 5 },
        { question: "Which of these is NOT a valid method to declare a variable in modern JavaScript?", options: ["let", "const", "var", "set"], correct: 3, marks: 5 },
        { question: "What is the primary purpose of CSS Grid?", options: ["Styling text and fonts", "Creating complex two-dimensional layouts", "Handling user events", "Storing data on the client-side"], correct: 1, marks: 10 },
        { question: "In the context of Flexbox, what does 'justify-content' control?", options: ["Alignment along the cross axis", "The spacing and alignment of flex items along the main axis", "The stacking order of elements", "The font size of flex items"], correct: 1, marks: 10 },
        { question: "Which hook is used to perform side effects in a React functional component?", options: ["useState", "useContext", "useEffect", "useReducer"], correct: 2, marks: 15 },
        { question: "What does the CSS property 'box-sizing: border-box;' do?", options: ["It adds a border to every box.", "It includes padding and border in the element's total width and height.", "It automatically calculates the box size based on content.", "It treats the box as an inline element."], correct: 1, marks: 10 },
        { question: "Which HTTP method is typically used to request data from a server without changing anything?", options: ["POST", "PUT", "DELETE", "GET"], correct: 3, marks: 5 },
        { question: "What is the key difference between 'localStorage' and 'sessionStorage'?", options: ["localStorage is faster.", "sessionStorage is cleared when the page session ends (e.g., tab is closed).", "localStorage can only store strings.", "sessionStorage has a larger storage limit."], correct: 1, marks: 10 },
        { question: "The JavaScript `Array.prototype.map()` method always returns:", options: ["The original array, modified.", "A new array with the results of calling a provided function on every element.", "A boolean value indicating success.", "The first element that satisfies the condition."], correct: 1, marks: 15 },
        { question: "What is the purpose of the `alt` attribute on an `<img>` tag?", options: ["To provide a title for the image.", "To specify the image's alignment.", "To provide alternative text for screen readers and if the image fails to load.", "To link the image to another resource."], correct: 2, marks: 5 }
    ];

    let currentQuestionIndex = 0;
    let userAnswers = new Array(quizData.length).fill(null);
    let markedQuestions = new Array(quizData.length).fill(false);

    const resultsPage = document.getElementById('results-page');
    const quizContainer = document.getElementById('quiz');
    const resultsChartArea = document.getElementById('results-chart-area');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const submitBtn = document.getElementById('submit-btn');
    const markBtn = document.getElementById('mark-btn');
    const questionIndexSpan = document.getElementById('question-index');
    const navigatorButtonsContainer = document.getElementById('navigator-buttons-container');
    const navigationControls = document.querySelector('.navigation-controls');
    const statusBar = document.querySelector('.status-bar');

    const TOTAL_POSSIBLE_MARKS = quizData.reduce((sum, q) => sum + q.marks, 0);
    const PASSING_PERCENTAGE = 40;

    function buildNavigator() {
        navigatorButtonsContainer.innerHTML = '';
        quizData.forEach((_, index) => {
            const button = document.createElement('button');
            button.className = 'navigator-btn';
            button.textContent = index + 1;
            button.onclick = () => jumpToQuestion(index);
            navigatorButtonsContainer.appendChild(button);
        });
    }

    function jumpToQuestion(index) {
        currentQuestionIndex = index;
        displayQuestion();
    }

    function displayQuestion() {
        const questionData = quizData[currentQuestionIndex];
        let optionsHTML = questionData.options.map((option, index) => {
            const isChecked = userAnswers[currentQuestionIndex] === index ? 'checked' : '';
            return `
                <div>
                    <input type="radio" id="option${index}" name="question${currentQuestionIndex}" value="${index}" ${isChecked} onclick="saveAnswer(${index})">
                    <label for="option${index}">${option}</label>
                </div>
            `;
        }).join('');
        quizContainer.innerHTML = `<div class="question-block ${markedQuestions[currentQuestionIndex] ? 'marked' : ''}"><p class="question">${currentQuestionIndex + 1}. ${questionData.question}</p><div class="options">${optionsHTML}</div></div>`;
        updateStatusAndControls();
    }

    window.saveAnswer = function(optionIndex) {
        const questionNumber = currentQuestionIndex + 1;
        const answerIndex = parseInt(optionIndex, 10);
        console.log(`Answer saved for Question #${questionNumber}. You selected option index: ${answerIndex}`);
        userAnswers[currentQuestionIndex] = answerIndex;
        updateStatusAndControls();
    }

    window.changeQuestion = function(direction) {
        const newIndex = currentQuestionIndex + direction;
        if (newIndex >= 0 && newIndex < quizData.length) {
            currentQuestionIndex = newIndex;
            displayQuestion();
        }
    }

    window.toggleMarkQuestion = function() {
        markedQuestions[currentQuestionIndex] = !markedQuestions[currentQuestionIndex];
        displayQuestion();
    }

    function updateStatusAndControls() {
        prevBtn.disabled = currentQuestionIndex === 0;
        nextBtn.disabled = currentQuestionIndex === quizData.length - 1;
        nextBtn.style.display = currentQuestionIndex === quizData.length - 1 ? 'none' : 'inline-block';
        submitBtn.style.display = currentQuestionIndex === quizData.length - 1 ? 'inline-block' : 'none';
        questionIndexSpan.textContent = `Question ${currentQuestionIndex + 1} of ${quizData.length}`;
        markBtn.textContent = markedQuestions[currentQuestionIndex] ? 'Unmark Review' : 'Mark for Review';
        const navButtons = navigatorButtonsContainer.querySelectorAll('.navigator-btn');
        navButtons.forEach((button, index) => {
            button.classList.remove('current', 'answered', 'marked');
            if (index === currentQuestionIndex) button.classList.add('current');
            if (userAnswers[index] !== null) button.classList.add('answered');
            if (markedQuestions[index]) button.classList.add('marked');
        });
    }

    window.submitQuiz = function() {
        let score = 0;
        let correctCount = 0;
        quizData.forEach((question, index) => {
            if (userAnswers[index] === question.correct) {
                score += question.marks;
                correctCount++;
            }
        });
        const incorrectCount = quizData.length - correctCount;
        const percentageScore = TOTAL_POSSIBLE_MARKS > 0 ? (score / TOTAL_POSSIBLE_MARKS) * 100 : 0;
        const passed = percentageScore >= PASSING_PERCENTAGE;
        const resultColor = passed ? '#28a745' : '#dc3545';
        const feedbackText = passed ? "Congratulations, you passed! 🎉" : "You failed. Better luck next time. 🧐";
        quizContainer.style.display = 'none';
        navigationControls.style.display = 'none';
        statusBar.style.display = 'none';
        resultsPage.style.display = 'block';
        resultsChartArea.innerHTML = `
            <p class="result-summary" style="color:${resultColor}">${feedbackText}</p>
            <div class="result-text"><strong>Correct Answers:</strong> <strong>${correctCount}</strong> out of ${quizData.length}</div>
            <div class="result-text"><strong>Your Score:</strong> <strong>${score}</strong> out of ${TOTAL_POSSIBLE_MARKS} (${percentageScore.toFixed(1)}%)</div>
            <div style="margin-top:20px; font-size: 1.1em; display:flex; justify-content:center; gap: 30px; font-weight: 500;">
                <span style="color: #28a745;">🟩 Correct: ${correctCount}</span>
                <span style="color: #dc3545;">🟥 Incorrect/Unanswered: ${incorrectCount}</span>
            </div>
            <p style="margin-top: 25px; font-weight: bold; font-size: 1.2em; color: #343a40;">
                Result Status: <span style="color: ${resultColor};">${passed ? 'PASSED' : 'FAILED'}</span> (Passing Target: ${PASSING_PERCENTAGE}%)
            </p>
        `;
    }

    buildNavigator();
    displayQuestion();
});