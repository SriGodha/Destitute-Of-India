# Meet The Destitutes of India

A comprehensive web platform developed by YugaYatra Retail (Opc) Pvt Ltd to help identify and support destitute individuals across India through mobile technology and community collaboration.

## 🌟 Features

### Core Functionality
- **Mobile Camera Integration**: Take photos of destitute individuals with precise geolocation
- **Location Services**: Automatic GPS tracking and address resolution
- **Real-time Posting**: Upload photos with location data and descriptions
- **Interactive Gallery**: View all destitute reports with detailed information
- **Google Maps Integration**: Click on photos to open exact location in Google Maps

### User Experience
- **Mobile Responsive**: Optimized for all device sizes
- **Beautiful UI**: Modern, compassionate design with smooth animations
- **PWA Ready**: Progressive Web App features for mobile-like experience
- **Accessibility**: Designed with accessibility in mind

### Additional Pages
- **About Us**: Company information and mission
- **Mission & Vision**: Detailed goals and objectives
- **Contact Us**: Contact form and company details
- **Donate**: QR scanner and donation options
- **Legal Pages**: Disclaimer, Privacy Policy, Terms of Use

## 🛠️ Technology Stack

### Frontend
- **React 18**: Modern UI framework
- **React Router**: Client-side routing
- **Framer Motion**: Smooth animations
- **React Webcam**: Camera integration
- **Axios**: HTTP client
- **React Icons**: Icon library

### Backend
- **Node.js**: Server runtime
- **Express.js**: Web framework
- **MongoDB**: NoSQL database
- **Mongoose**: MongoDB ODM
- **Multer**: File upload handling
- **CORS**: Cross-origin resource sharing

### Development Tools
- **Concurrently**: Run frontend and backend simultaneously
- **Nodemon**: Auto-restart server on changes
- **React Scripts**: Frontend development tools

## 📋 Prerequisites

Before running this application, make sure you have:

- **Node.js** (v14 or higher)
- **npm** or **yarn**
- **MongoDB** (local installation or MongoDB Atlas)
- **Git**

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd destitute-app
```

### 2. Install Dependencies
```bash
# Install backend dependencies
npm install

# Install frontend dependencies
cd client
npm install
cd ..
```

### 3. Environment Configuration

Create a `.env` file in the root directory:
```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/destitute-app

# Optional: For production
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/destitute-app
```

### 4. Start MongoDB
Make sure MongoDB is running on your system:
```bash
# Start MongoDB service
mongod
```

### 5. Run the Application

#### Development Mode (Recommended)
```bash
# Run both frontend and backend simultaneously
npm run dev
```

#### Separate Mode
```bash
# Terminal 1: Start backend
npm run server

# Terminal 2: Start frontend
npm run client
```

### 6. Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## 📱 Usage

### Taking Photos
1. Click "FOUND A DESTITUTE - Take Picture" on the home page
2. Allow camera and location permissions when prompted
3. Take a photo of the destitute individual
4. Enable location services to capture GPS coordinates
5. Add optional description
6. Click "Post it" to upload

### Viewing Reports
- Browse all destitute reports on the home page
- Click on photos to view detailed information
- Click the map icon to open location in Google Maps
- View timestamp, location, and description for each report

## 🗄️ Database Schema

### Destitute Model
```javascript
{
  image: String,           // Base64 encoded image
  location: {
    type: String,          // "Point"
    coordinates: [Number], // [longitude, latitude]
    address: String,       // Full address
    city: String,          // City name
    state: String,         // State name
    country: String        // Country (default: "India")
  },
  timestamp: Date,         // When photo was taken
  description: String,     // Optional description
  status: String,          // "active", "resolved", "pending"
  reportedBy: String,      // Reporter name
  createdAt: Date,         // Auto-generated
  updatedAt: Date          // Auto-generated
}
```

## 🔧 API Endpoints

### Destitutes
- `GET /api/destitutes` - Get all destitute reports
- `POST /api/destitutes` - Create new destitute report
- `GET /api/destitutes/:id` - Get specific destitute report
- `PATCH /api/destitutes/:id/status` - Update report status

### Upload
- `POST /api/upload` - Handle image uploads

## 🎨 Design Features

### Color Scheme
- **Primary**: Purple gradient (#667eea to #764ba2)
- **Secondary**: White and light grays
- **Accent**: Compassionate blues and greens

### Typography
- **Font**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700

### Animations
- **Framer Motion**: Smooth page transitions
- **Hover Effects**: Interactive elements
- **Loading States**: User feedback

## 📱 Mobile Features

### PWA Capabilities
- **Installable**: Add to home screen
- **Offline Ready**: Service worker support
- **Mobile Optimized**: Touch-friendly interface

### Camera Integration
- **Webcam API**: Direct camera access
- **Location Services**: GPS and geocoding
- **Image Compression**: Optimized uploads

## 🔒 Security Features

### Data Protection
- **Input Validation**: Server-side validation
- **Rate Limiting**: Prevent abuse
- **CORS Configuration**: Secure cross-origin requests
- **Helmet**: Security headers

### Privacy
- **Location Consent**: User permission required
- **Data Encryption**: Secure transmission
- **Privacy Policy**: Comprehensive data handling

## 🚀 Deployment

### Production Build
```bash
# Build frontend
npm run build

# Start production server
npm start
```

### Environment Variables
Set these for production:
```env
NODE_ENV=production
MONGODB_URI=your-production-mongodb-uri
PORT=5000
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is developed by YugaYatra Retail (Opc) Pvt Ltd.

## 📞 Support

For support and questions:
- **Email**: support@yugayatra.com
- **Phone**: +91 98765 43210
- **Address**: YugaYatra Retail (Opc) Pvt Ltd, Mumbai, Maharashtra, India

## 🙏 Acknowledgments

- React community for the amazing framework
- MongoDB for the robust database
- OpenStreetMap for geocoding services
- All contributors and supporters

---

**Developed with ❤️ by YugaYatra Retail (Opc) Pvt Ltd**

*"Meet The Destitutes of India - Building a compassionate and connected India through technology"* 