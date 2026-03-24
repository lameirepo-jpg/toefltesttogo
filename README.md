# TOEFL Writing Section - Mocktest App

A comprehensive web-based practice application for the TOEFL Writing Section based on the new 2026 format.

## 📋 Overview

This application provides a realistic testing environment for all three writing tasks in the new TOEFL format:

1. **Build a Sentence** - Arrange words to form correct sentences (10 questions)
2. **Write an Email** - Compose an email based on given prompts (7 minutes)
3. **Academic Discussion** - Respond to a professor's question (10 minutes, 100+ words)

## ✨ Features

### Test Mode
- **Clean, distraction-free interface** simulating the real exam
- **Accurate timers** for timed tasks (7 min for email, 10 min for discussion)
- **Drag-and-drop interface** for sentence building
- **Real-time word counter** for writing tasks
- **Auto-save functionality** to prevent data loss
- **Progress tracking** for multi-question tasks

### Review Mode
- **Instant scoring** for sentence building task
- **Self-evaluation checklists** for email and discussion tasks
- **Sample high-scoring responses** with explanations
- **Detailed feedback** on your performance
- **Tips and strategies** for improvement
- **Export results** functionality

## 🚀 Getting Started

### Installation

1. Download or clone this repository
2. No installation required - it's a pure HTML/CSS/JavaScript app!

### Running the App

Simply open `index.html` in your web browser:
- Double-click the file, or
- Right-click and select "Open with" your preferred browser
- Or use a local server (recommended for best experience)

### Using a Local Server (Optional but Recommended)

For the best experience, especially for loading JSON data files:

**Using Python:**
```bash
# Python 3
python -m http.server 8000

# Then open: http://localhost:8000
```

**Using Node.js:**
```bash
npx http-server -p 8000

# Then open: http://localhost:8000
```

**Using VS Code:**
- Install "Live Server" extension
- Right-click on `index.html` and select "Open with Live Server"

## 📖 How to Use

### Taking a Test

1. **Select a Task** from the home page:
   - Task 1: Build a Sentence (no time limit)
   - Task 2: Write an Email (7 minutes)
   - Task 3: Academic Discussion (10 minutes)
   - Or take the complete test (all three tasks)

2. **Complete the Task**:
   - **Task 1**: Drag words from the word bank to the drop zone to build sentences
   - **Task 2**: Select your writing style and compose an email addressing all bullet points
   - **Task 3**: Read the professor's question and student responses, then write your own response

3. **Submit** when finished (or when time expires)

4. **Review Your Results**:
   - See your score for Task 1
   - Review your written responses for Tasks 2 & 3
   - Use self-evaluation checklists
   - Compare with sample high-scoring responses
   - Read tips for improvement

### Navigation

- **Home Button**: Return to the main menu
- **Practice Again**: Start a new test
- **Export Results**: Copy or download your results

## 📁 Project Structure

```
toefl-writing-app/
├── index.html              # Landing page
├── test-mode.html          # Test interface
├── review-mode.html        # Results and feedback
├── css/
│   ├── main.css           # Landing page styles
│   ├── test-mode.css      # Test interface styles
│   └── review-mode.css    # Review interface styles
├── js/
│   ├── app.js             # Landing page logic
│   ├── test-mode.js       # Test functionality
│   ├── review-mode.js     # Review functionality
│   ├── timer.js           # Timer class
│   └── storage.js         # LocalStorage management
├── data/
│   ├── sentences.json          # Sentence building questions
│   ├── email-prompts.json      # Email writing prompts
│   ├── discussion-prompts.json # Discussion topics
│   └── sample-responses.json   # High-scoring examples
└── README.md
```

## 🔧 Customization

### Adding Your Own Questions

You can easily add more questions by editing the JSON files in the `data/` folder:

#### Adding Sentences (`data/sentences.json`):
```json
{
  "id": 11,
  "words": ["Your", "sentence", "words", "here"],
  "correctOrder": [0, 1, 2, 3],
  "difficulty": "easy"
}
```

#### Adding Email Prompts (`data/email-prompts.json`):
```json
{
  "id": 4,
  "purpose": "Your email purpose",
  "bulletPoints": [
    "First point to address",
    "Second point to address",
    "Third point to address"
  ],
  "source": "your-source"
}
```

#### Adding Discussion Prompts (`data/discussion-prompts.json`):
```json
{
  "id": 4,
  "professorQuestion": "Your question here",
  "student1Response": "First student's opinion",
  "student2Response": "Second student's opinion",
  "source": "your-source"
}
```

### Adding Sample Responses

Edit `data/sample-responses.json` to add high-scoring examples for review mode.

## 📚 Resources

### Official TOEFL Resources
- [ETS TOEFL Official Website](https://www.ets.org/toefl)
- [TOEFL Performance Descriptors](https://www.ets.org/pdfs/toefl/toefl-ibt-performance-descriptors.pdf)

### Sample Questions Sources
- [TOEFL Resources - Writing Section](https://www.toeflresources.com/writing-section/)
- [TOEFL Resources - Speaking Section](https://www.toeflresources.com/speaking-section/)
- [Lex Tutor - Fill in the Blanks](https://www.lextutor.ca/tests/levels/productive/uwla.html)

## 💡 Tips for Success

### Task 1: Build a Sentence
- Pay attention to word order rules
- Questions start with question words (Who, What, Where, When, Why, How)
- Subject usually comes before verb
- Practice common sentence patterns

### Task 2: Write an Email
- **Informal**: Use contractions, casual language, friendly tone
- **Semi-formal**: Balance between friendly and professional
- **Formal**: No contractions, professional language, respectful tone
- Always address all three bullet points
- Include appropriate greeting and closing

### Task 3: Academic Discussion
- State your opinion clearly in the first sentence
- Acknowledge other perspectives
- Provide specific examples and details
- Aim for 120-150 words for a complete response
- Use transitions and organize your ideas logically

## 🔒 Privacy

All data is stored locally in your browser using localStorage. No information is sent to any server. Your test results remain private on your device.

## 🐛 Troubleshooting

**Problem**: JSON data files not loading
- **Solution**: Use a local server instead of opening the file directly

**Problem**: Timer not working correctly
- **Solution**: Refresh the page and try again

**Problem**: Drag and drop not working
- **Solution**: Make sure you're using a modern browser (Chrome, Firefox, Safari, Edge)

**Problem**: Results not saving
- **Solution**: Check that your browser allows localStorage and isn't in private/incognito mode

## 📝 Browser Compatibility

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ⚠️ Internet Explorer (not supported)

## 🤝 Contributing

To add more questions or improve the app:

1. Edit the JSON files in the `data/` folder
2. Test your changes
3. Share your improvements!

## 📄 License

This is an educational tool for TOEFL preparation. Sample questions are inspired by official TOEFL format and publicly available practice materials.

## 🎯 Future Enhancements

Potential features for future versions:
- Reading section practice
- Listening section with audio
- Speaking section with recording
- More question types
- Performance analytics over time
- Mobile app version

## 📧 Support

For questions or issues, please refer to the official TOEFL resources or TOEFL preparation communities.

---

**Good luck with your TOEFL preparation! 🎓**
