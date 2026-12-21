# 🍅 Advanced Pomodoro Timer

A modern, feature-rich Pomodoro Timer web application built with pure HTML, CSS, and JavaScript. This application helps you boost productivity using the Pomodoro Technique - 25-minute work intervals separated by short breaks.


Live site:https://sehar-ali-dev.github.io/Pomodoro-Timer/


repo link: https://github.com/sehar-ali-dev/Pomodoro-Timer/


![Pomodoro Timer](https://img.shields.io/badge/HTML5-orange) ![CSS3](https://img.shields.io/badge/CSS3-blue) ![JavaScript](https://img.shields.io/badge/JavaScript-yellow) ![Accessibility](https://img.shields.io/badge/Accessibility-green)

## 🌟 Features

### Core Functionality
- ✅ **Start, Stop, Resume** - Full control over your timer
- ✅ **Configurable Intervals** - Customize work sessions, short breaks, and long breaks
- ✅ **Session Tracking** - Automatically tracks completed work sessions
- ✅ **Smart Session Switching** - Automatically suggests long breaks after 4 work sessions
- ✅ **Sound Notifications** - Audio alerts when sessions end
- ✅ **Browser Notifications** - Desktop notifications (with permission)

### Advanced Features
- 🎨 **Beautiful UI** - Modern, clean design inspired by Pomofocus and time.fyi
- 📱 **Fully Responsive** - Works perfectly on desktop, tablet, and mobile devices
- 🌙 **Dark Mode Support** - Automatically adapts to system preferences
- ⌨️ **Keyboard Shortcuts** - Control the timer without touching your mouse
- ♿ **Accessible** - Full ARIA labels, screen reader support, and keyboard navigation
- 💾 **Local Storage** - Settings and progress persist across sessions
- 🎯 **Progress Ring** - Visual circular progress indicator
- 🔔 **Toast Notifications** - In-app notifications for user feedback

### Accessibility Features
- Full ARIA labels and roles
- Screen reader announcements
- Keyboard navigation support
- High contrast mode support
- Reduced motion support
- Focus indicators

## 📋 Project Structure

```
Pomodoro Timer/
├── index.html          # Main HTML structure
├── styles.css          # Advanced CSS styling with animations
├── script.js           # JavaScript timer logic and state management
├── .gitignore          # Git ignore file for hidden files
└── README.md           # Project documentation
```

## 🚀 How to Build This Project (Step-by-Step)

### Step 1: Create Project Directory
```bash
mkdir "Pomodoro Timer"
cd "Pomodoro Timer"
```

### Step 2: Create HTML File
Create `index.html` with the following structure:
- HTML5 doctype and meta tags
- Semantic HTML structure (header, main, footer)
- Timer display with circular progress indicator
- Control buttons (Start, Pause, Reset)
- Session type selector (Work, Short Break, Long Break)
- Settings panel for customization
- Accessibility attributes (ARIA labels, roles)

### Step 3: Create CSS File
Create `styles.css` with:
- CSS variables for easy theming
- Responsive design with media queries
- Animations and transitions
- Dark mode support using `@media (prefers-color-scheme: dark)`
- Accessibility features (high contrast, reduced motion)
- Mobile-first responsive breakpoints

### Step 4: Create JavaScript File
Create `script.js` with:
- `PomodoroTimer` class for state management
- Timer logic with `setInterval`
- Session switching functionality
- Local storage for settings persistence
- Sound notification using Web Audio API
- Browser notification API integration
- Keyboard event handlers
- Accessibility announcements

### Step 5: Create .gitignore File
Create `.gitignore` to hide:
- Operating system files (.DS_Store, Thumbs.db)
- Editor files (.vscode/, .idea/)
- Node modules (if using npm later)
- Log files
- Temporary files

### Step 6: Test the Application
Open `index.html` in a web browser to test all features.

## 🎯 How to Use

### Basic Usage
1. **Open the Application** - Simply open `index.html` in any modern web browser
2. **Select Session Type** - Choose between Work, Short Break, or Long Break
3. **Start Timer** - Click the Start button or press `Space`
4. **Focus** - Work until the timer ends
5. **Take a Break** - When the session ends, take a break
6. **Repeat** - Continue the cycle for maximum productivity

### Keyboard Shortcuts
| Key | Action |
|-----|--------|
| `Space` | Start/Pause timer |
| `R` | Reset timer |
| `1` | Switch to Work session |
| `2` | Switch to Short Break |
| `3` | Switch to Long Break |
| `S` | Toggle Settings panel |

### Customizing Settings
1. Click the **⚙️ Settings** button (or press `S`)
2. Adjust the duration for each session type:
   - Work Duration: 1-60 minutes (default: 25)
   - Short Break: 1-30 minutes (default: 5)
   - Long Break: 1-60 minutes (default: 15)
3. Toggle sound notifications on/off
4. Click **Save Settings**

### Session Flow
- Work sessions are tracked automatically
- After 4 completed work sessions, a Long Break is suggested
- Otherwise, a Short Break is suggested
- Progress is saved to local storage

## 🛠️ Technologies Used

- **HTML5** - Semantic markup and structure
- **CSS3** - Styling, animations, and responsive design
- **Vanilla JavaScript** - Timer logic and state management
- **Web Audio API** - Sound notifications
- **Notification API** - Browser notifications
- **Local Storage API** - Settings persistence

## 🎨 Customization

### Changing Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --primary-color: #e74c3c;
    --secondary-color: #3498db;
    /* ... more variables */
}
```

### Modifying Default Durations
Edit the default values in `script.js`:
```javascript
this.durations = {
    work: 25,
    shortBreak: 5,
    longBreak: 15
};
```

## 📱 Browser Compatibility

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Opera (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🔒 Privacy

This application:
- Does not collect any user data
- Does not require internet connection
- Stores settings locally in your browser
- Does not use any third-party services

## 🌐 Deployment Options

### Option 1: GitHub Pages
1. Create a GitHub repository
2. Upload the project files
3. Enable GitHub Pages in repository settings
4. Access your app at `https://username.github.io/repository-name`

### Option 2: Netlify Drop
1. Go to [Netlify Drop](https://app.netlify.com/drop)
2. Drag and drop the project folder
3. Get an instant live URL

### Option 3: Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel` in the project directory
3. Follow the prompts

### Option 4: Local Server
Using Python:
```bash
python -m http.server 8000
```
Using Node.js (http-server):
```bash
npx http-server
```

## 🐛 Troubleshooting

### Sound Not Playing
- Check if sound is enabled in settings
- Ensure browser allows audio playback
- Some browsers require user interaction before playing audio

### Notifications Not Showing
- Grant notification permission when prompted
- Check browser notification settings
- Ensure notifications are enabled in system settings

### Timer Not Accurate
- The timer uses JavaScript intervals which may drift slightly
- For absolute precision, consider using Web Workers
- For most use cases, the current implementation is sufficient

## 📚 Learning Resources

This project demonstrates:
- **State Management** - Class-based state management pattern
- **DOM Manipulation** - Efficient DOM updates
- **Event Handling** - Click, keyboard, and visibility events
- **CSS Animations** - Smooth transitions and keyframe animations
- **Responsive Design** - Mobile-first approach with media queries
- **Accessibility** - ARIA labels, roles, and screen reader support
- **Local Storage** - Client-side data persistence
- **Web APIs** - Audio, Notification, and Storage APIs

## 🤝 Contributing

Feel free to fork this project and make improvements:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📝 License

This project is open source and available for educational purposes.

## 🙏 Acknowledgments

- Inspired by [Pomofocus](https://pomofocus.io/)
- Inspired by [time.fyi](https://time.fyi/pomodoro)
- Pomodoro Technique by Francesco Cirillo

## 📧 Contact

For questions or suggestions, feel free to open an issue in the repository.

---

**Built with ❤️ using HTML, CSS & JavaScript**

Happy Productivity! 🍅


https://roadmap.sh/projects/pomodoro-timer


https://roadmap.sh/projects/pomodoro-timer
