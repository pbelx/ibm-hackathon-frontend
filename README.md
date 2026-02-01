# Universal Dispatcher Frontend

A React-based web interface for the Universal Dispatcher API - an AI-powered service dispatch system.

## Features

- **Chat Interface**: Real-time communication with the AI dispatcher agent
- **Leads Management**: View and manage service leads
- **Skills Testing**: Interactive skill execution for:
  - Service triage
  - Territory resolution
  - Technician assignment
  - Quote calculation
- **Health Monitoring**: Real-time backend API status
- **Responsive Design**: Works on desktop and mobile devices

## Setup

### Prerequisites

- Node.js 14+ and npm
- Backend API running on `http://localhost:8000`

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create environment configuration:
```bash
cp .env.example .env
```

3. (Optional) Update `.env` if your backend API is running on a different URL:
```
REACT_APP_API_URL=http://your-api-url:8000
```

### Running the Frontend

Development mode:
```bash
npm start
```

The app will open at `http://localhost:3000`

### Building for Production

```bash
npm run build
```

Creates an optimized production build in the `build/` directory.

## Project Structure

```
frontend/
├── public/
│   └── index.html           # HTML entry point
├── src/
│   ├── App.js              # Main app component
│   ├── index.js            # React DOM render
│   └── components/
│       ├── Chat.js         # Chat interface component
│       ├── Leads.js        # Leads display component
│       ├── Skills.js       # Skills testing component
│       └── HealthCheck.js  # Backend health status
├── package.json
└── README.md
```

## API Integration

The frontend communicates with the following backend endpoints:

### Health Check
- `GET /health` - Check if backend is running

### Chat
- `POST /chat` - Send message to AI agent

### Leads
- `GET /leads` - Retrieve service leads

### Skills
- `POST /skill/triage` - Analyze service requests
- `POST /skill/resolve_territory` - Determine service territory
- `POST /skill/assign_technician` - Assign best technician
- `POST /skill/calculate_quote` - Calculate pricing

## Troubleshooting

### Backend Connection Issues

If you see "Backend Offline" message:
1. Ensure the backend API is running on the configured URL
2. Check the `REACT_APP_API_URL` in `.env`
3. Verify CORS is properly configured on the backend

### CORS Errors

Make sure your backend has CORS enabled for the frontend origin:
```python
# In your FastAPI backend
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

## Technologies Used

- **React 18** - UI framework
- **Tailwind CSS** - Styling (via CDN)
- **Lucide Icons** - Icon library
- **Axios/Fetch** - HTTP client

## Notes

- The frontend uses Tailwind CSS via CDN for quick styling
- For production, consider moving to a local Tailwind installation
- All API responses are displayed in the UI for debugging
- Chat messages persist during the session but reset on page reload

## Development

To extend the frontend:

1. Add new components in `src/components/`
2. Import and use them in `App.js`
3. Update navigation tabs as needed
4. Ensure API calls match the OpenAPI specification

## License

MIT
