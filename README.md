# 🇱🇺 Lëtzebuergesch Test Prep

A full-stack web application for Luxembourgish language test preparation, featuring picture descriptions, conversation practice, essential phrases, and voice recording capabilities.

## 📋 Project Structure

```
sproochentestai/
├── backend/                 # Python FastAPI backend
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py         # FastAPI application entry point
│   │   ├── models/         # Pydantic data models
│   │   ├── routers/        # API route handlers
│   │   └── data/           # Application content data
│   ├── requirements.txt    # Python dependencies
│   └── setup.py           # Package setup
├── frontend/               # React frontend
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── services/      # API service layer
│   │   ├── App.jsx        # Main application component
│   │   └── App.css        # Application styles
│   ├── package.json       # Node dependencies
│   └── vite.config.js     # Vite configuration
└── README.md
```

## 🚀 Features

- **Picture Descriptions**: Practice describing photos in Luxembourgish with model answers
- **Conversation Topics**: Six conversation topics (Work, Family, Transport, Vacation, Food, Sports)
- **Essential Phrases**: Organized phrase lists for test preparation
- **Voice Recording**: Record and playback your pronunciation practice
- **Responsive Design**: Works on desktop and mobile devices

## 🛠️ Technology Stack

### Backend
- **FastAPI**: Modern Python web framework
- **Pydantic**: Data validation using Python type annotations
- **Uvicorn**: ASGI server for running FastAPI

### Frontend
- **React**: UI library for building user interfaces
- **Vite**: Next-generation frontend build tool
- **Axios**: HTTP client for API requests

## 📦 Installation & Setup

### Prerequisites
- Python 3.8 or higher
- Node.js 16 or higher
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment (recommended):
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Run the FastAPI server:
```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at `http://localhost:8000`

API documentation: `http://localhost:8000/docs`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file (optional):
```bash
cp .env.example .env
```

4. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## 🔌 API Endpoints

### Pictures
- `GET /api/pictures` - Get all picture descriptions
- `GET /api/pictures/{id}` - Get a specific picture

### Conversations
- `GET /api/conversations` - Get all conversation topics
- `GET /api/conversations/{topic_id}` - Get a specific conversation topic

### Phrases
- `GET /api/conversations/phrases/all` - Get all phrase categories

## 🎯 Usage

1. Start both the backend and frontend servers
2. Open your browser to `http://localhost:5173`
3. Navigate through the tabs:
   - **Overview**: Introduction and test tips
   - **Pictures**: Click on any picture card to see the full description
   - **Conversation**: Click on a topic to practice with voice recording
   - **Phrases**: Browse essential phrases organized by category

### Voice Recording

1. Click on any conversation topic
2. Click "Test Microphone" to verify your microphone works
3. Click "Start Recording" to begin recording your answer
4. Click "Stop Recording" when finished
5. Click "Play Recording" to hear your recording

## 🔧 Development

### Backend Development

The backend uses a modular structure:
- `main.py`: Application setup and configuration
- `models/schemas.py`: Pydantic models for data validation
- `routers/`: API endpoint handlers
- `data/content.py`: Static content (pictures, conversations, phrases)

To add new content, edit `backend/app/data/content.py`

### Frontend Development

The frontend uses React with functional components and hooks:
- Components are located in `src/components/`
- API calls are centralized in `src/services/api.js`
- Styles are in `src/App.css`

## 🧪 Testing

### Backend Testing
```bash
cd backend
pytest
```

### Frontend Testing
```bash
cd frontend
npm test
```

## 📝 License

See LICENSE file for details.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For issues and questions, please open an issue on GitHub.