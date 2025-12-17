# SafeWalk - Women's Safety at Night

SafeWalk is a comprehensive, modern web application designed to help women stay safe while navigating at night. It combines real-time safety alerts, AI-powered route suggestions, emergency contacts, and a supportive community network.

## Features

### Core Safety Features
- **Real-Time Unsafe Zone Alerts**: Get instant notifications about areas with reported safety concerns
- **AI-Powered Safe Routes**: Smart route suggestions based on real-time data and community reports
- **Emergency Contacts**: Quick access to emergency services and personal emergency contacts
- **Live Location Sharing**: Share your location with trusted contacts in real-time
- **SOS Emergency Button**: One-tap access to emergency services from any page
- **Community Network**: Connect with other women, share experiences, and build a supportive community

### Advanced Features
- **Dark Mode**: Comfortable viewing in any lighting condition with automatic theme detection
- **Buddy System**: Find buddies to travel with and receive live location updates
- **Analytics Dashboard**: Track your safety stats and community contributions
- **Offline Support**: Works seamlessly even without internet connection
- **PWA Support**: Install as a mobile app for instant access
- **Real-Time Incident Map**: Visual representation of safety zones and reported incidents
- **Loading States & Animations**: Smooth, responsive user experience with visual feedback

## Technology Stack

- **Frontend**: Next.js 16 with React 19
- **Styling**: Tailwind CSS v4 with custom dark mode
- **State Management**: localStorage for offline-first data persistence
- **Authentication**: Local session-based auth system
- **Components**: shadcn/ui with custom SafeWalk enhancements
- **Real-time Features**: WebSocket-ready architecture
- **PWA**: Full Progressive Web App support

## Getting Started

### Installation

1. **Clone or download the project**
   \`\`\`bash
   git clone <repository-url>
   cd safewalk
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Run development server**
   \`\`\`bash
   npm run dev
   \`\`\`

4. **Open in browser**
   Navigate to `http://localhost:3000`

### First Time Setup

1. Click "Start SafeWalk" on the homepage
2. Create an account with your name and email
3. Explore the dashboard and add emergency contacts
4. Enable location sharing for the buddy system
5. Check out community safety reports and tips

## Usage

### Adding Emergency Contacts
1. Go to Emergency Help page
2. Click "Add Contact" button
3. Fill in contact details (name, phone, relation)
4. Your contacts will be saved locally

### Finding Safe Routes
1. Navigate to Safe Route page
2. Enter your starting location and destination
3. Receive AI-powered route suggestion with safety score
4. Follow provided safety tips for your journey

### Reporting Safety Issues
1. Visit Safety Zones page
2. Enter GPS coordinates (or use current location)
3. Your report helps the community stay informed

### Community Engagement
1. Go to Community Network page
2. View and upvote community safety reports
3. Share your own safety experiences
4. Connect with other women in your area

## Features Explained

### Dark Mode
- Automatically detects system preference
- Toggle anytime from any navigation bar
- Reduces eye strain during night navigation
- Fully themed with purple and white palette

### SOS Emergency Button
- Available on every page (bottom right corner)
- Press once to activate (5-second countdown)
- Sends location and alert to all emergency contacts
- Can be cancelled before countdown completes

### Offline Support
- All essential features work without internet
- Data syncs when connection restored
- Emergency contacts cached for offline access
- Works perfectly as a PWA

### PWA Installation
- Install as app on mobile or desktop
- Add to home screen functionality
- Works offline and loads instantly
- Receive notifications for emergencies

## Data Security

- All data stored locally in your browser
- No data sent to external servers
- Password-protected accounts
- Can clear all data anytime
- Compliant with privacy regulations

## Architecture

### Components
- Modular, reusable React components
- Responsive design for all devices
- Dark/light mode support throughout
- Smooth animations and transitions

### State Management
- Browser localStorage for persistence
- Real-time syncing between tabs
- Automatic data backup
- Easy data export/import

### Database
- Client-side storage (localStorage)
- Quick access and instant loading
- Works offline seamlessly
- Unlimited data capacity per user

## Browser Compatibility

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Deployment

### Deploy to Vercel
\`\`\`bash
npm run build
vercel deploy
\`\`\`

### Environment Variables
No backend environment variables needed for basic functionality.

## Future Roadmap

- Backend integration with real database
- Real-time incident mapping
- Machine learning safety predictions
- Integration with local police departments
- Multi-language support
- Smart home integration
- Wearable device support

## Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## Support

For support, email support@safewalk.app or visit our help center.

## License

MIT License - feel free to use for personal or commercial projects

---

**SafeWalk**: Empowering women with safety, one step at a time.
