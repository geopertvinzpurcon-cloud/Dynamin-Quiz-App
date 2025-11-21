// Quiz Data - 20 JavaScript & jQuery Questions
const quizData = [
    {
        question: "What symbol is used for jQuery?",
        choices: ["@", "$", "&", "%"],
        correct: 1
    },
    {
        question: "Which shows an alert in JavaScript?",
        choices: ["show(\"Hi\")", "popup(\"Hi\")", "alert(\"Hi\")", "message(\"Hi\")"],
        correct: 2
    },
    {
        question: "How do you select an ID in jQuery?",
        choices: ["id(\"id\")", "$(\"#id\")", ".id(\"id\")", "selectID(\"#id\")"],
        correct: 1
    },
    {
        question: "Which hides an element in jQuery?",
        choices: [".invisible()", ".hide()", ".none()", ".remove()"],
        correct: 1
    },
    {
        question: "What does $('.item') select?",
        choices: ["The second element only", "Only the first element", "All elements with class \"item\"", "Elements with tag \"item\""],
        correct: 2
    },
    {
        question: "Which changes text in JavaScript?",
        choices: ["element.change(\"Hi\")", "element.innerHTML = \"Hi\"", "element.valueText(\"Hi\")", "element.replaceText(\"Hi\")"],
        correct: 1
    },
    {
        question: "Which changes text in jQuery?",
        choices: ["$(\"p\").string(\"Hello\")", "$(\"p\").write(\"Hello\")", "$(\"p\").text(\"Hello\")", "$(\"p\").changeText(\"Hello\")"],
        correct: 2
    },
    {
        question: "Which selects all elements with class \"box\" in JavaScript?",
        choices: ["document.getBoxes(\".box\")", "document.querySelectorAll(\".box\")", "document.find(\".box\")", "document.search(\".box\")"],
        correct: 1
    },
    {
        question: "Which adds a click event in jQuery?",
        choices: ["$(\"#btn\").onPress()", "$(\"#btn\").click(function(){})", "$(\"#btn\").whenClick()", "$(\"#btn\").press(function(){})"],
        correct: 1
    },
    {
        question: "Which declares a variable in JavaScript?",
        choices: ["var x = 1;", "make x = 1;", "variable x = 1;", "new x = 1;"],
        correct: 0
    },
    {
        question: "Which shows an element in jQuery?",
        choices: [".visible()", ".show()", ".appear()", ".unhide()"],
        correct: 1
    },
    {
        question: "JavaScript is used to make web pages:",
        choices: ["Interactive", "Change domain name", "Increase hosting size", "Remove servers"],
        correct: 0
    },
    {
        question: "jQuery is:",
        choices: ["A database tool", "A JavaScript library", "A CSS framework", "A web server"],
        correct: 1
    },
    {
        question: "Which is a JavaScript comment?",
        choices: ["<!-- comment -->", "# comment", "// comment", "comment()"],
        correct: 2
    },
    {
        question: "Which logs text to the console?",
        choices: ["console.write(\"Hi\")", "console.log(\"Hi\")", "console.print(\"Hi\")", "log.console(\"Hi\")"],
        correct: 1
    },
    {
        question: "Which fades out an element in jQuery?",
        choices: ["$(\"p\").opacity(0)", "$(\"p\").fadeOut()", "$(\"p\").lightOff()", "$(\"p\").fadeDown()"],
        correct: 1
    },
    {
        question: "Which correctly defines a function in JavaScript?",
        choices: ["function test(){}", "newFunction test(){}", "define test(){}", "func test(){}"],
        correct: 0
    },
    {
        question: "Which operator checks equality in JavaScript?",
        choices: ["++", "==", "=>", "!="],
        correct: 1
    },
    {
        question: "What does $(\"#box\").css(\"color\",\"red\") do?",
        choices: ["Deletes the box", "Moves the box", "Changes text color to red", "Removes the CSS"],
        correct: 2
    },
    {
        question: "Which attaches a click event in JavaScript?",
        choices: ["document.querySelector(\"#btn\").onclick = function(){}", "runClick(\"#btn\")", "document.click(\"#btn\")", "activate(\"#btn\")"],
        correct: 0
    }
];

// Quiz State
let answeredCount = 0;
let correctCount = 0;
const userAnswers = {};

$(document).ready(function() {
    initializeQuiz();
});

function initializeQuiz() {
    const $container = $('#questions-container');
    $container.empty();

    // Create question elements
    quizData.forEach((question, index) => {
        const questionHTML = createQuestionElement(question, index);
        $container.append(questionHTML);
    });

    // Attach click handlers to all radio buttons
    attachQuestionHandlers();
}

function createQuestionElement(question, index) {
    const questionId = `question-${index}`;
    const optionsHTML = question.choices.map((choice, choiceIndex) => {
        const radioId = `${questionId}-option-${choiceIndex}`;
        return `
            <label class="option-label">
                <input type="radio" name="${questionId}" value="${choiceIndex}" id="${radioId}">
                <span class="option-text">${choice}</span>
            </label>
        `;
    }).join('');

    return `
        <div class="question-box" id="${questionId}" data-question-index="${index}">
            <div class="question-header">
                <span class="question-number">Question ${index + 1} / ${quizData.length}</span>
                <span class="answered-badge">✓ Answered</span>
            </div>
            <h3 class="question-text">${question.question}</h3>
            <div class="options-wrapper">
                ${optionsHTML}
            </div>
        </div>
    `;
}

function attachQuestionHandlers() {
    // Use event delegation for radio button changes
    $(document).on('change', 'input[type="radio"]', function() {
        const $radioButton = $(this);
        const questionId = $radioButton.attr('name');
        const $questionBox = $(`#${questionId}`);
        const questionIndex = $questionBox.data('question-index');
        const selectedValue = parseInt($radioButton.val());

        // Store user answer
        const wasAnswered = userAnswers[questionIndex] !== undefined;
        userAnswers[questionIndex] = selectedValue;

        // If this is a new answer, increment counter
        if (!wasAnswered) {
            answeredCount++;
            const correctAnswer = quizData[questionIndex].correct;
            if (selectedValue === correctAnswer) {
                correctCount++;
            }
        }

        // Apply blur effect and disable inputs
        $questionBox.addClass('blurred');
        $questionBox.find('input').prop('disabled', true);

        // Update progress
        updateProgress();

        // Check if all questions are answered
        if (answeredCount === quizData.length) {
            setTimeout(showResults, 500);
        }
    });
}

function updateProgress() {
    const percentage = (answeredCount / quizData.length) * 100;
    $('#progress-fill').css('width', percentage + '%');
    $('#progress-text').text(`${answeredCount} / ${quizData.length} Answered`);
}

function showResults() {
    // Hide questions container
    $('#questions-container').fadeOut(300, function() {
        // Show score section
        const percentage = Math.round((correctCount / quizData.length) * 100);
        
        $('#final-score').text(`${correctCount} / ${quizData.length}`);
        $('#score-percentage').text(`${percentage}%`);

        // Generate feedback message
        let feedbackMessage = '';
        if (percentage === 100) {
            feedbackMessage = '🎉 Perfect Score! Outstanding Performance!';
        } else if (percentage >= 80) {
            feedbackMessage = '⭐ Excellent Work! Great Understanding!';
        } else if (percentage >= 60) {
            feedbackMessage = '👍 Good Job! Keep Practicing!';
        } else if (percentage >= 40) {
            feedbackMessage = '📚 Nice Try! Review the Concepts!';
        } else {
            feedbackMessage = '💪 Keep Learning! Practice More!';
        }

        $('#score-feedback').html(`<p>${feedbackMessage}</p>`);

        // Show results
        $('#score-section').fadeIn(400);
    });

    // Attach restart button
    $('#restart-btn').off('click').on('click', restartQuiz);
}

function restartQuiz() {
    // Reset state
    answeredCount = 0;
    correctCount = 0;
    for (let key in userAnswers) {
        delete userAnswers[key];
    }

    // Hide score section
    $('#score-section').fadeOut(300, function() {
        // Reset progress
        $('#progress-fill').css('width', '0%');
        $('#progress-text').text('0 / 20 Answered');

        // Reinitialize quiz
        initializeQuiz();
        $('#questions-container').fadeIn(300);
    });
}