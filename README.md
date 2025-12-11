# Interactive MCQ Test Website

A comprehensive, responsive HTML/CSS/JavaScript template for creating interactive multiple-choice question (MCQ) tests with a modern, user-friendly interface.

## Features

✅ **Interactive Answer Selection** - Click on options to select answers  
✅ **Visual Feedback** - Correct answers highlighted in green, incorrect in red  
✅ **Progress Tracking** - Visual progress bar and question counter  
✅ **Navigation** - Previous/Next buttons to move between questions  
✅ **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices  
✅ **Keyboard Support** - Arrow keys for navigation, number keys (1-4) for selection  
✅ **Results Display** - Final score with percentage calculation  
✅ **Modern UI** - Beautiful gradient design with smooth animations  

## File Structure

```
PythonTest/
├── index.html      # Main HTML structure
├── styles.css      # All styling and responsive design
├── script.js       # JavaScript functionality
└── README.md       # This file
```

## How to Use

1. **Open the Website**: Simply open `index.html` in any modern web browser
2. **Customize Questions**: Edit the `questions` array in `script.js` to add your own questions
3. **Modify Styling**: Adjust colors, fonts, and layout in `styles.css`
4. **Add Features**: Extend functionality in `script.js`

## Customizing Questions

To add your own questions, edit the `questions` array in `script.js`:

```javascript
const questions = [
    {
        question: "Your question text here?",
        options: ["Option A", "Option B", "Option C", "Option D"],
        correctAnswer: 0  // Index of correct answer (0 = A, 1 = B, 2 = C, 3 = D)
    },
    // Add more questions...
];
```

## Customization Options

### Changing Colors

Edit the color values in `styles.css`:
- Primary gradient: `#667eea` and `#764ba2`
- Correct answer: `#4caf50`
- Incorrect answer: `#f44336`

### Adjusting Layout

- Container width: Modify `max-width` in `.container` class
- Padding: Adjust `padding` values in various sections
- Font sizes: Change `font-size` values for different screen sizes

### Adding More Questions

Simply add more objects to the `questions` array. The application will automatically adjust.

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## JavaScript Functionality Explained

### Core Functions

1. **`initializeTest()`** - Sets up the test with initial state
2. **`loadQuestion(index)`** - Displays a question and its options
3. **`selectOption(optionIndex)`** - Handles answer selection
4. **`submitAnswer()`** - Validates and submits the selected answer
5. **`nextQuestion()`** - Navigates to the next question
6. **`previousQuestion()`** - Navigates to the previous question
7. **`showResults()`** - Displays final test results
8. **`resetTest()`** - Resets the test to start over

### State Management

The application uses three main state variables:
- `currentQuestionIndex` - Tracks which question is currently displayed
- `selectedAnswers` - Array storing user's selected answers
- `submittedAnswers` - Array tracking which questions have been submitted

## Keyboard Shortcuts

- **Arrow Left** - Previous question
- **Arrow Right** - Next question (if current is submitted)
- **1-4** - Select option A, B, C, or D
- **Enter** - Submit answer

## Future Enhancement Suggestions

1. **Timer Functionality** - Add a countdown timer for each question or the entire test
2. **Question Shuffling** - Randomize question order
3. **Answer Review** - Allow users to review all answers before final submission
4. **Score History** - Store and display previous test scores
5. **Multiple Test Modes** - Practice mode vs. Exam mode
6. **Question Categories** - Organize questions by topics
7. **Image Support** - Add images to questions
8. **Explanation Display** - Show explanations for correct answers
9. **Local Storage** - Save progress in browser's local storage
10. **Backend Integration** - Connect to a server for question management

## Responsive Breakpoints

- **Desktop**: Default styles (800px+)
- **Tablet**: 768px and below
- **Mobile**: 480px and below

## Accessibility Features

- Semantic HTML structure
- Focus indicators for keyboard navigation
- Screen reader friendly labels
- High contrast color schemes
- Keyboard navigation support

## License

This template is free to use and modify for any purpose.

## Support

For questions or issues, refer to the code comments which provide detailed explanations of each section.

