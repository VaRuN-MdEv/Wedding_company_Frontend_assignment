# Quiz Application - Test Your Knowledge

A beautiful, interactive quiz application built with Next.js, TypeScript, Tailwind CSS, and Framer Motion. This project implements a pixel-perfect design with glassmorphism effects, smooth animations, and full accessibility compliance.

## 🚀 Live Demo

[Deploy on Vercel and add your live URL here]

## 📋 Features

- **Interactive Quiz Interface**: Navigate through multiple-choice questions with smooth transitions
- **Glassmorphism Design**: Modern frosted glass effect with gradient backgrounds
- **Smooth Animations**: Powered by Framer Motion for delightful user experience
- **Accessibility (WCAG 2.1)**: Full keyboard navigation, ARIA labels, and screen reader support
- **Progress Tracking**: Visual progress indicator showing current question position
- **Results Screen**: Beautiful score display with percentage calculation
- **Responsive Design**: Optimized for desktop screens with mobile-friendly fallbacks
- **Decorative Elements**: Cat paw decoration with "Best of Luck!" speech bubble

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Deployment**: Vercel-ready

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd The_wedding_company
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Project Structure

```
The_wedding_company/
├── app/
│   ├── globals.css          # Global styles and Tailwind imports
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Main page with quiz logic
├── components/
│   ├── QuizInterface.tsx    # Main quiz component
│   ├── ResultsScreen.tsx    # Results display component
│   └── CatPawDecoration.tsx # Decorative cat paw element
├── public/                  # Static assets (if any)
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── README.md
```

## 🎨 Design Implementation

### Quiz Interface
- **Background**: Gradient from blue-100 via blue-50 to purple-100
- **Card**: White with 80% opacity, backdrop blur, rounded corners
- **Typography**: Serif font for title, sans-serif for body text
- **Colors**: Teal-800 for headings, gray-700 for body text
- **Progress Indicator**: Horizontal lines showing question progress
- **Answer Options**: White buttons with hover states and selection highlighting

### Results Screen
- **Background**: Gradient from cyan-50 via blue-50 to cyan-100
- **Score Display**: Large serif font with percentage
- **Animations**: Spring animations for score reveal
- **CTA Button**: "Start Again" button to restart quiz

## ♿ Accessibility Features

- **Keyboard Navigation**:
  - Arrow keys (← →) for question navigation
  - Number keys (1-3) for answer selection
  - Tab navigation through all interactive elements
- **ARIA Labels**: All buttons and interactive elements have descriptive labels
- **Screen Reader Support**: Proper semantic HTML with roles and regions
- **Focus Management**: Visible focus indicators on all interactive elements
- **Progress Announcements**: ARIA progressbar with current question status

## 🎯 Key Features Implemented

1. **Question Navigation**
   - Previous/Next buttons with disabled states
   - Submit button on final question
   - Answer selection required before navigation

2. **Scoring System**
   - Tracks selected answers
   - Calculates percentage score
   - Displays results with animation

3. **Animations**
   - Page transitions
   - Answer option animations
   - Score reveal with spring physics
   - Hover and tap states

4. **State Management**
   - React hooks for state management
   - Preserves answers when navigating between questions
   - Resets state on "Start Again"

## 📝 Assumptions Made

1. **Desktop-First Design**: Optimized for desktop screens (1920x1080 and similar)
2. **Question Count**: Fixed set of 4 questions (easily expandable)
3. **Answer Format**: Multiple choice with 3 options per question
4. **No Backend**: All quiz data is stored in the frontend
5. **Single Quiz**: One quiz per session (can be extended for multiple quizzes)

## ⏱️ Time Spent

- **Project Setup**: 15 minutes
- **Component Development**: 2 hours
- **Styling & Design**: 1.5 hours
- **Accessibility Implementation**: 1 hour
- **Testing & Polish**: 30 minutes
- **Documentation**: 30 minutes

**Total**: Approximately 5.5 hours

## 🚀 Deployment

### Deploy to Vercel

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings
   - Click "Deploy"

3. **Environment Variables**
   - No environment variables required for this project

### Build for Production

```bash
npm run build
npm start
```

## 🧪 Testing

- Tested on Chrome, Firefox, and Edge
- Verified keyboard navigation
- Tested with screen reader (NVDA)
- Checked responsive behavior on various screen sizes
- Validated all animations and transitions

## 📄 License

This project is created for assignment purposes.

## 👤 Author

Built as part of a frontend development assignment demonstrating:
- Pixel-perfect design implementation
- Modern React/Next.js development
- Accessibility best practices
- Clean code architecture

---

**Note**: This application is optimized for desktop screens. Mobile responsiveness is included as a fallback but the design is primarily focused on desktop experience.

