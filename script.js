// ============================================
// MCQ Test Application - JavaScript
// ============================================

const questions = [
    { question: "Python was developed by __________________", options: ["Guido Van Rossum", "Dennis Ritchie", "Ken Thnompson", "Bjarne stroustrup"], correctAnswer: 0 },
    { question: "Python was developed in the year_______________", options: ["2000", "1990", "1995", "1991"], correctAnswer: 3 },
    { question: "Standard python compiler is written in ___________ language.", options: ["VC++", "C++", "C", "PERL"], correctAnswer: 2 },
    { question: "PVM is often called as _____________", options: ["python interpreter", "python compiler", "python volatile machine", "portable virtual machine"], correctAnswer: 0 },
    { question: "What is the value of the following expression? Float(11 // 2 + 2 / 2)", options: ["6.5", "3.25", "6.0", "5.5"], correctAnswer: 2 },
    { question: "What is the value of the following expression? 8/4/2, 8/(4/2)", options: ["4.0, 1.0", "1.0, 4.0", "1.0, 1.0", "4.0, 4.0"], correctAnswer: 1 },
    { question: "What will be the value of the following python expression? 9 + 4 % 5", options: ["3", "13", "1", "9"], correctAnswer: 1 },
    { question: "Which among them is incorrect for set s={10,20,30,40}", options: ["Len(s)", "Sum(s)", "Print(s[3])", "Max(s)"], correctAnswer: 2 },
    { question: "_____________ datatype represents a group of elements written in the form of several key values pairs.", options: ["complex", "byte", "bytearray", "dict"], correctAnswer: 3 },
    { question: "0c or 0C in the beginning of a number represents a ______________ literal.", options: ["Octal", "Decimal", "Binary", "Hexadecimal"], correctAnswer: 0 },
    { question: "0b or 0B in the beginning of a number represents a ______________ literal.", options: ["Octal", "Decimal", "Binary", "Hexadecimal"], correctAnswer: 2 },
    { question: "Constants should be written in _______ case", options: ["lower case", "First character in capitals", "Upper case", "Any case"], correctAnswer: 2 },
    { question: "The elements of ___________type can be modified.", options: ["Tuple", "Range", "Byte", "List"], correctAnswer: 3 },
    { question: "Which of the following is Python prompt?", options: ["#", ">>", "<<", ">>>"], correctAnswer: 3 },
    { question: "What is output of 3*2**2?", options: ["15", "12", "18", "36"], correctAnswer: 1 },
    { question: "When there are multiple words in a construct, they should be given with _________", options: [".", "-", "_", ","], correctAnswer: 2 },
    { question: "Triple double quotes or triple single quotes at the beginning and end are used for ___________", options: ["Strings", "Constants", "Multiline comments", "characters"], correctAnswer: 2 },
    { question: "____________ is not a sequence in python.", options: ["Bytes", "Tuple", "Complex", "Range"], correctAnswer: 2 },
    { question: "_____________ represents group of elements or items.", options: ["Complex", "Sequence", "Bool", "Int"], correctAnswer: 1 },
    { question: "Which of the following is not a numeric type in python?", options: ["Int", "Float", "Complex", "all the above"], correctAnswer: 2 },

    // Due to character limit, remaining questions continue below...
];
questions.push(
    { question: "What is the result of the following: 10 % 3", options: ["3", "1", "0", "0.3"], correctAnswer: 1 },
    { question: "What type of language is Python?", options: ["High level", "Low level", "Machine level", "None"], correctAnswer: 0 },
    { question: "What is the output of: type(3.5)", options: ["int", "float", "double", "numeric"], correctAnswer: 1 },
    { question: "Which of the following is immutable?", options: ["List", "Dictionary", "Tuple", "Set"], correctAnswer: 2 },
    { question: "Which method is used to add an item to a list?", options: ["add()", "append()", "insert()", "push()"], correctAnswer: 1 },
    { question: "Which method is used to remove an item from a list?", options: ["delete()", "remove()", "discard()", "pop()"], correctAnswer: 1 },
    { question: "The index of the first element in a list is:", options: ["0", "1", "-1", "None"], correctAnswer: 0 },
    { question: "What is the output of len('python')?", options: ["5", "7", "6", "8"], correctAnswer: 2 },
    { question: "Which operator is used for exponentiation?", options: ["^", "**", "//", "%"], correctAnswer: 1 },
    { question: "Which of these is not a keyword?", options: ["for", "while", "print", "if"], correctAnswer: 2 },
    { question: "How do you start a comment in python?", options: ["//", "#", "/*", "--"], correctAnswer: 1 },
    { question: "Which function is used to get user input?", options: ["scan()", "input()", "get()", "read()"], correctAnswer: 1 },
    { question: "Which data type is returned by input()?", options: ["int", "float", "string", "bool"], correctAnswer: 2 },
    { question: "What is the correct file extension for Python files?", options: [".pyth", ".pt", ".py", ".p"], correctAnswer: 2 },
    { question: "Which of the following is used to define a function?", options: ["fun", "function", "define", "def"], correctAnswer: 3 },
    { question: "Which keyword is used to exit a loop?", options: ["stop", "exit", "break", "quit"], correctAnswer: 2 },
    { question: "Which loop is used to iterate over a sequence?", options: ["if", "else", "for", "switch"], correctAnswer: 2 },
    { question: "What is the output for: bool(0)", options: ["1", "True", "False", "None"], correctAnswer: 2 },
    { question: "Which is used to convert a string to an integer?", options: ["str()", "float()", "int()", "chr()"], correctAnswer: 2 },
    { question: "What is the output of: 2 ** 3", options: ["6", "8", "9", "12"], correctAnswer: 1 },
    { question: "Which function returns the type of a variable?", options: ["id()", "type()", "class()", "var()"], correctAnswer: 1 },
    { question: "Which of the following is mutable?", options: ["Tuple", "String", "List", "Set"], correctAnswer: 2 },
    { question: "Which operator is used for floor division?", options: ["//", "/", "%", "**"], correctAnswer: 0 },
    { question: "Python is ______ typed language.", options: ["statically", "weakly", "strongly", "moderately"], correctAnswer: 2 },
    { question: "Which method is used to find length of list?", options: ["length()", "size()", "count()", "len()"], correctAnswer: 3 },
    { question: "Python code block starts with:", options: ["{}", "()", "Indentation", ";"], correctAnswer: 2 },
    { question: "What is the output of: 'a' * 3", options: ["aaa", "a3", "error", "3a"], correctAnswer: 0 },
    { question: "What is the output of: 5 > 3", options: ["True", "False", "0", "1"], correctAnswer: 0 },
    { question: "Which keyword is used in exception handling?", options: ["if", "try", "catch", "except"], correctAnswer: 1 },
    { question: "How do you create a tuple?", options: ["[]", "{}", "()", "<>"], correctAnswer: 2 }
);
questions.push(
    { question: "Which module in Python supports regular expressions?", options: ["regex", "re", "pyregex", "string"], correctAnswer: 1 },
    { question: "Which function is used to get the largest value?", options: ["big()", "max()", "highest()", "top()"], correctAnswer: 1 },
    { question: "Which operator is used to compare two values?", options: ["=", "==", ":=", "equals"], correctAnswer: 1 },
    { question: "Which data type is used to store True/False?", options: ["integer", "string", "boolean", "float"], correctAnswer: 2 },
    { question: "Which of the following is a logical operator?", options: ["and", "plus", "or", "and/or"], correctAnswer: 0 },
    { question: "Which loop continues even if condition is false at least once?", options: ["for", "while", "do while", "loop"], correctAnswer: 1 },
    { question: "Which symbol is used to separate items in a list?", options: [";", ".", ",", ":"], correctAnswer: 2 },
    { question: "Which of the following is used to convert to string?", options: ["str()", "string()", "char()", "s()"], correctAnswer: 0 },
    { question: "Which of the following is a valid variable name?", options: ["my-var", "1num", "_value", "num#"], correctAnswer: 2 },
    { question: "Which of these is NOT a data type?", options: ["set", "tuple", "array", "dict"], correctAnswer: 2 },
    { question: "What is the output of 10 // 3?", options: ["3.3", "3", "3.0", "4"], correctAnswer: 1 },
    { question: "What is the output of int(5.9)?", options: ["5", "6", "5.9", "error"], correctAnswer: 0 },
    { question: "Which function is used to get ASCII value of a character?", options: ["ascii()", "ord()", "chr()", "code()"], correctAnswer: 1 },
    { question: "Which method adds element at specific index?", options: ["add()", "append()", "insert()", "push()"], correctAnswer: 2 },
    { question: "Which keyword is used to create a class?", options: ["class", "struct", "object", "define"], correctAnswer: 0 },
    { question: "Which keyword is used to create an object?", options: ["object", "new", "create", "init"], correctAnswer: 1 },
    { question: "Which method removes last element from list?", options: ["remove()", "discard()", "pop()", "delete()"], correctAnswer: 2 },
    { question: "Which collection stores unique items?", options: ["list", "set", "tuple", "string"], correctAnswer: 1 },
    { question: "Which statement is used to skip current iteration?", options: ["skip", "jump", "continue", "pass"], correctAnswer: 2 },
    { question: "Which statement is used for doing nothing?", options: ["continue", "nothing", "pass", "skip"], correctAnswer: 2 },
    { question: "What is output of: len([10,20,30,40])?", options: ["5", "4", "3", "2"], correctAnswer: 1 },
    { question: "What is output of: min(3,7,2,9)?", options: ["2", "3", "7", "9"], correctAnswer: 0 },
    { question: "What is output of: max(3,7,2,9)?", options: ["2", "3", "7", "9"], correctAnswer: 3 },
    { question: "Which is used to convert to float?", options: ["int()", "double()", "float()", "decimal()"], correctAnswer: 2 },
    { question: "Python language is developed by?", options: ["Ritchie", "Rossum", "James Gosling", "Ken"], correctAnswer: 1 },
    { question: "Which symbol is used to denote block of code?", options: ["{}", "()", "Indentation", "[]"], correctAnswer: 2 },
    { question: "Which operator evaluates to True if both operands are True?", options: ["or", "not", "and", "xor"], correctAnswer: 2 },
    { question: "Which operator is used for not equal?", options: ["!=", "==", "=", "!=="], correctAnswer: 0 },
    { question: "Which of these is iterable?", options: ["int", "float", "string", "bool"], correctAnswer: 2 },
    { question: "Which removes whitespace from both sides?", options: ["trim()", "strip()", "clean()", "remove()"], correctAnswer: 1 }
);
questions.push(
    { question: "Which removes whitespace from left side?", options: ["lstrip()", "rstrip()", "strip()", "left()"], correctAnswer: 0 },
    { question: "Which removes whitespace from right side?", options: ["lstrip()", "right()", "strip()", "rstrip()"], correctAnswer: 3 },
    { question: "What is output of: 'PYTHON'.lower()", options: ["python", "PYTHON", "Python", "error"], correctAnswer: 0 },
    { question: "What is output of: 'python'.upper()", options: ["Python", "PYTHON", "python", "Error"], correctAnswer: 1 },
    { question: "Which operator checks membership?", options: ["in", "is", "==", "has"], correctAnswer: 0 },
    { question: "Which operator checks identity?", options: ["in", "is", "==", "has"], correctAnswer: 1 },
    { question: "Which keyword is used to define anonymous function?", options: ["def", "lambda", "func", "define"], correctAnswer: 1 },
    { question: "Which function returns absolute value?", options: ["abs()", "absolute()", "fabs()", "mod()"], correctAnswer: 0 },
    { question: "Which module is used for mathematical operations?", options: ["calc", "math", "numbers", "compute"], correctAnswer: 1 },
    { question: "What is output of: round(4.6)?", options: ["5", "4", "4.0", "6"], correctAnswer: 0 },
    { question: "Which converts integer to character?", options: ["ord()", "char()", "chr()", "ascii()"], correctAnswer: 2 },
    { question: "Which loop is best for iterating a list?", options: ["while", "for", "loop", "repeat"], correctAnswer: 1 },
    { question: "What is output of: 3 == 3.0?", options: ["False", "True", "Error", "None"], correctAnswer: 1 },
    { question: "What is output of: 3 is 3?", options: ["True", "False", "Error", "None"], correctAnswer: 0 },
    { question: "Which method returns index of a value in list?", options: ["locate()", "find()", "position()", "index()"], correctAnswer: 3 },
    { question: "What is output of: len({'a':1,'b':2})?", options: ["1", "3", "2", "4"], correctAnswer: 2 },
    { question: "Which structure holds key-value pairs?", options: ["list", "tuple", "set", "dict"], correctAnswer: 3 },
    { question: "Which operator is used for string concatenation?", options: ["+", "&", "*", "%"], correctAnswer: 0 },
    { question: "What is output of: 'Hi' + 'Hello'?", options: ["Hi Hello", "HiHello", "Hi+Hello", "Error"], correctAnswer: 1 },
    { question: "Which method splits a string?", options: ["cut()", "divide()", "break()", "split()"], correctAnswer: 3 },
    { question: "Which method joins strings?", options: ["merge()", "join()", "add()", "together()"], correctAnswer: 1 },
    { question: "Which operator returns remainder?", options: ["%", "/", "//", "**"], correctAnswer: 0 },
    { question: "Which data type is ordered & mutable?", options: ["set", "tuple", "list", "dict"], correctAnswer: 2 },
    { question: "Which data type is unordered & mutable?", options: ["list", "set", "tuple", "string"], correctAnswer: 1 },
    { question: "Which data type is unordered & immutable?", options: ["tuple", "list", "set", "frozenset"], correctAnswer: 3 },
    { question: "What is output of: bool('hello')?", options: ["False", "True", "None", "Error"], correctAnswer: 1 },
    { question: "Which symbol is used for comments?", options: ["//", "#", "/*", "**"], correctAnswer: 1 },
    { question: "What is output of: 4 != 5?", options: ["False", "True", "Error", "None"], correctAnswer: 1 },
    { question: "Which function is used to display output?", options: ["echo()", "display()", "print()", "out()"], correctAnswer: 2 },
    { question: "Which operator is used to multiply strings?", options: ["*", "+", "-", "%"], correctAnswer: 0 }
);
questions.push(
    { question: "Which function converts string to list?", options: ["list()", "str()", "split()", "convert()"], correctAnswer: 0 },
    { question: "What is output of: type([])?", options: ["dict", "list", "tuple", "set"], correctAnswer: 1 },
    { question: "Which method removes all items from list?", options: ["delete()", "remove()", "clear()", "pop()"], correctAnswer: 2 },
    { question: "Which method removes a key-value pair in dict?", options: ["delete()", "pop()", "remove()", "clear()"], correctAnswer: 1 },
    { question: "Which function returns length of string?", options: ["count()", "size()", "len()", "range()"], correctAnswer: 2 },
    { question: "Which function is used to convert list to tuple?", options: ["toTuple()", "tuple()", "convert()", "list()"], correctAnswer: 1 },
    { question: "Which of these is used to store multiple data types?", options: ["int", "list", "float", "bool"], correctAnswer: 1 },
    { question: "Which function returns minimum value?", options: ["min()", "minimum()", "small()", "lowest()"], correctAnswer: 0 },
    { question: "Which function returns maximum value?", options: ["high()", "top()", "max()", "big()"], correctAnswer: 2 },
    { question: "Which keyword is used to inherit a class?", options: ["base", "extends", "super", "inherits"], correctAnswer: 2 },
    { question: "Which function returns memory address of object?", options: ["loc()", "id()", "mem()", "addr()"], correctAnswer: 1 },
    { question: "Which operator is used for logical OR?", options: ["||", "or", "|", "nor"], correctAnswer: 1 },
    { question: "Which operator is used for logical NOT?", options: ["no", "not", "!", "none"], correctAnswer: 1 },
    { question: "Which function gives quotient & remainder?", options: ["mod()", "qr()", "divmod()", "split()"], correctAnswer: 2 },
    { question: "Which operator is used to raise power?", options: ["power()", "^", "**", "exp()"], correctAnswer: 2 },
    { question: "Which of the following is immutable?", options: ["set", "tuple", "list", "dictionary"], correctAnswer: 1 },
    { question: "Which method sorts a list?", options: ["arrange()", "order()", "sort()", "align()"], correctAnswer: 2 },
    { question: "Which method reverses a list?", options: ["reverse()", "back()", "invert()", "flip()"], correctAnswer: 0 },
    { question: "Which function converts number to hex?", options: ["hex()", "tohex()", "hexadecimal()", "h()"], correctAnswer: 0 },
    { question: "Which function converts number to binary?", options: ["bin()", "binary()", "tobin()", "b()"], correctAnswer: 0 },
    { question: "Which symbol is used for list?", options: ["{}", "()", "[]", "<>"], correctAnswer: 2 },
    { question: "Which symbol is used for tuple?", options: ["()", "[]", "{}", "<>"], correctAnswer: 0 },
    { question: "Which symbol is used for dictionary?", options: ["()", "<>", "{}", "[]"], correctAnswer: 2 },
    { question: "Which function returns squared value?", options: ["square()", "pow()", "sq()", "mul()"], correctAnswer: 1 },
    { question: "Which converts integer to binary string?", options: ["byte()", "bin()", "int()", "ascii()"], correctAnswer: 1 },
    { question: "Which is NOT a valid boolean literal?", options: ["True", "TRUE", "False", "False"], correctAnswer: 1 },
    { question: "Which method counts occurrences in string?", options: ["count()", "find()", "index()", "search()"], correctAnswer: 0 },
    { question: "Which method finds first occurrence of substring?", options: ["locate()", "find()", "position()", "indexof()"], correctAnswer: 1 },
    { question: "What is output of: 4 ** 0?", options: ["4", "1", "0", "error"], correctAnswer: 1 },
    { question: "Which method returns copy of list?", options: ["copy()", "duplicate()", "clone()", "same()"], correctAnswer: 0 }
);


// Application state
let currentQuestionIndex = 0;
let selectedAnswers = []; // Array to store user's selected answers
let submittedAnswers = []; // Array to track which questions have been submitted
let score = 0;

// Initialize the application when the page loads
document.addEventListener('DOMContentLoaded', function() {
    initializeTest();
});

/**
 * Initialize the test application
 */
function initializeTest() {
    // Initialize selectedAnswers array with null values
    selectedAnswers = new Array(questions.length).fill(null);
    submittedAnswers = new Array(questions.length).fill(false);
    currentQuestionIndex = 0;
    score = 0;
    
    // Update total questions count
    document.getElementById('totalQuestions').textContent = questions.length;
    document.getElementById('totalScore').textContent = questions.length;
    
    // Load the first question
    loadQuestion(currentQuestionIndex);
    updateProgressBar();
    updateNavigationButtons();
}

/**
 * Load and display a question
 * @param {number} index - The index of the question to load
 */
function loadQuestion(index) {
    // Validate index
    if (index < 0 || index >= questions.length) {
        return;
    }
    
    const question = questions[index];
    
    // Update question text
    document.getElementById('questionText').textContent = question.question;
    
    // Update question counter
    document.getElementById('currentQuestion').textContent = index + 1;
    
    // Clear previous options
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';
    
    // Create option elements
    const optionLabels = ['A', 'B', 'C', 'D'];
    question.options.forEach((option, optionIndex) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'option';
        optionElement.setAttribute('data-option-index', optionIndex);
        
        // Add label
        const label = document.createElement('div');
        label.className = 'option-label';
        label.textContent = optionLabels[optionIndex];
        
        // Add text
        const text = document.createElement('div');
        text.className = 'option-text';
        text.textContent = option;
        
        optionElement.appendChild(label);
        optionElement.appendChild(text);
        
        // Add click event listener
        if (!submittedAnswers[index]) {
            optionElement.addEventListener('click', () => selectOption(optionIndex));
        }
        
        // Mark as selected if this was the previously selected answer
        if (selectedAnswers[index] === optionIndex) {
            optionElement.classList.add('selected');
        }
        
        // If answer was submitted, show correct/incorrect styling
        if (submittedAnswers[index]) {
            optionElement.classList.add('disabled');
            if (optionIndex === question.correctAnswer) {
                optionElement.classList.add('correct');
            } else if (optionIndex === selectedAnswers[index] && optionIndex !== question.correctAnswer) {
                optionElement.classList.add('incorrect');
            }
        }
        
        optionsContainer.appendChild(optionElement);
    });
    
    // Update feedback message if answer was submitted
    updateFeedbackMessage(index);
    
    // Update navigation buttons
    updateNavigationButtons();
}

/**
 * Handle option selection
 * @param {number} optionIndex - The index of the selected option
 */
function selectOption(optionIndex) {
    // Don't allow selection if already submitted
    if (submittedAnswers[currentQuestionIndex]) {
        return;
    }
    
    // Remove previous selection
    const options = document.querySelectorAll('.option');
    options.forEach(option => {
        option.classList.remove('selected');
    });
    
    // Mark new selection
    options[optionIndex].classList.add('selected');
    selectedAnswers[currentQuestionIndex] = optionIndex;
}

/**
 * Submit the current answer
 */
function submitAnswer() {
    // Check if an option is selected
    if (selectedAnswers[currentQuestionIndex] === null) {
        alert('Please select an answer before submitting.');
        return;
    }
    
    // Check if already submitted
    if (submittedAnswers[currentQuestionIndex]) {
        return;
    }
    
    // Mark as submitted
    submittedAnswers[currentQuestionIndex] = true;
    
    // Check if answer is correct
    const question = questions[currentQuestionIndex];
    const isCorrect = selectedAnswers[currentQuestionIndex] === question.correctAnswer;
    
    if (isCorrect) {
        score++;
    }
    
    // Update UI to show correct/incorrect answers
    const options = document.querySelectorAll('.option');
    options.forEach((option, index) => {
        option.classList.add('disabled');
        option.removeEventListener('click', selectOption);
        
        if (index === question.correctAnswer) {
            option.classList.add('correct');
        } else if (index === selectedAnswers[currentQuestionIndex] && !isCorrect) {
            option.classList.add('incorrect');
        }
    });
    
    // Show feedback message
    updateFeedbackMessage(currentQuestionIndex);
    
    // Update navigation buttons
    updateNavigationButtons();
    
    // Check if all questions are answered
    if (submittedAnswers.every(submitted => submitted === true)) {
        setTimeout(() => {
            showResults();
        }, 2000);
    } else {
        // Show next button
        document.getElementById('submitBtn').style.display = 'none';
        document.getElementById('nextBtn').style.display = 'inline-block';
    }
}

/**
 * Update feedback message based on answer
 * @param {number} index - The index of the question
 */
function updateFeedbackMessage(index) {
    const feedbackMessage = document.getElementById('feedbackMessage');
    
    if (!submittedAnswers[index]) {
        feedbackMessage.classList.remove('show', 'correct', 'incorrect');
        return;
    }
    
    const question = questions[index];
    const isCorrect = selectedAnswers[index] === question.correctAnswer;
    
    feedbackMessage.classList.add('show');
    
    if (isCorrect) {
        feedbackMessage.classList.add('correct');
        feedbackMessage.classList.remove('incorrect');
        feedbackMessage.textContent = '✓ Correct! Well done!';
    } else {
        feedbackMessage.classList.add('incorrect');
        feedbackMessage.classList.remove('correct');
        feedbackMessage.textContent = `✗ Incorrect. The correct answer is: ${question.options[question.correctAnswer]}`;
    }
}

/**
 * Navigate to the next question
 */
function nextQuestion() {
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        loadQuestion(currentQuestionIndex);
        updateProgressBar();
        
        // Hide next button and show submit button if not submitted
        if (!submittedAnswers[currentQuestionIndex]) {
            document.getElementById('submitBtn').style.display = 'inline-block';
            document.getElementById('nextBtn').style.display = 'none';
        } else {
            document.getElementById('submitBtn').style.display = 'none';
            document.getElementById('nextBtn').style.display = 'inline-block';
        }
    }
}

/**
 * Navigate to the previous question
 */
function previousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuestion(currentQuestionIndex);
        updateProgressBar();
        
        // Update button visibility based on submission status
        if (!submittedAnswers[currentQuestionIndex]) {
            document.getElementById('submitBtn').style.display = 'inline-block';
            document.getElementById('nextBtn').style.display = 'none';
        } else {
            document.getElementById('submitBtn').style.display = 'none';
            document.getElementById('nextBtn').style.display = 'inline-block';
        }
    }
}

/**
 * Update the progress bar
 */
function updateProgressBar() {
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
}

/**
 * Update navigation buttons state
 */
function updateNavigationButtons() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    // Disable previous button on first question
    prevBtn.disabled = currentQuestionIndex === 0;
    
    // Disable next button on last question (unless showing results)
    if (currentQuestionIndex === questions.length - 1) {
        nextBtn.style.display = submittedAnswers[currentQuestionIndex] ? 'none' : 'inline-block';
    }
}

/**
 * Show final results
 */
function showResults() {
    // Hide main content
    document.querySelector('.main-content').style.display = 'none';
    document.querySelector('.header').style.display = 'none';
    
    // Show results section
    const resultsSection = document.getElementById('resultsSection');
    resultsSection.style.display = 'block';
    
    // Update score display
    document.getElementById('finalScore').textContent = score;
    const percentage = Math.round((score / questions.length) * 100);
    document.getElementById('scorePercentage').textContent = percentage + '%';
    
    // Add color based on performance
    const scorePercentage = document.getElementById('scorePercentage');
    if (percentage >= 80) {
        scorePercentage.style.color = '#4caf50';
    } else if (percentage >= 60) {
        scorePercentage.style.color = '#ff9800';
    } else {
        scorePercentage.style.color = '#f44336';
    }
}

/**
 * Reset the test to start over
 */
function resetTest() {
    // Reset state
    currentQuestionIndex = 0;
    selectedAnswers = new Array(questions.length).fill(null);
    submittedAnswers = new Array(questions.length).fill(false);
    score = 0;
    
    // Show main content and header
    document.querySelector('.main-content').style.display = 'block';
    document.querySelector('.header').style.display = 'block';
    
    // Hide results section
    document.getElementById('resultsSection').style.display = 'none';
    
    // Reset buttons
    document.getElementById('submitBtn').style.display = 'inline-block';
    document.getElementById('nextBtn').style.display = 'none';
    
    // Reload first question
    loadQuestion(0);
    updateProgressBar();
    updateNavigationButtons();
}

// ============================================
// Additional Features (Optional Enhancements)
// ============================================

/**
 * Keyboard navigation support
 * Add keyboard shortcuts for better accessibility
 */
document.addEventListener('keydown', function(event) {
    // Don't handle keyboard events if results are showing
    if (document.getElementById('resultsSection').style.display === 'block') {
        return;
    }
    
    // Arrow keys for navigation
    if (event.key === 'ArrowLeft' && currentQuestionIndex > 0) {
        previousQuestion();
    } else if (event.key === 'ArrowRight' && currentQuestionIndex < questions.length - 1) {
        if (submittedAnswers[currentQuestionIndex]) {
            nextQuestion();
        }
    }
    
    // Number keys (1-4) for selecting options
    const key = parseInt(event.key);
    if (key >= 1 && key <= 4) {
        const optionIndex = key - 1;
        if (optionIndex < questions[currentQuestionIndex].options.length) {
            selectOption(optionIndex);
        }
    }
    
    // Enter key to submit
    if (event.key === 'Enter' && !submittedAnswers[currentQuestionIndex]) {
        submitAnswer();
    }
});

