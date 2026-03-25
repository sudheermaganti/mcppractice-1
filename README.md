# mcppractice-1: USPS Tracking FastAPI with MCP Integration

A FastAPI application that integrates with an MCP (Model Context Protocol) server to fetch USPS package tracking details.

## Features

- FastAPI REST API for USPS tracking
- MCP server integration for fetching tracking information
- Health check endpoint
- Configurable MCP server connection
- Docker-ready

## Setup

### Prerequisites

- Python 3.8+
- pip or poetry
- An available MCP server that provides USPS tracking functionality

### Installation

1. Clone the repository:
```bash
cd /Users/sudheermaganti/Desktop/Sudheer/Repos/mcppractice-1
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

### Configuration

Configure your MCP server using environment variables:

**Option 1: Set environment variables**
```bash
export MCP_SERVER_COMMAND="python -m your_mcp_server"
export USPS_TRACKING_TOOL="get_usps_tracking"
```

**Option 2: Create a `.env` file**
```env
MCP_SERVER_COMMAND=python -m your_mcp_server
USPS_TRACKING_TOOL=get_usps_tracking
```

### Running the Application

```bash
python main.py
```

The API will be available at `http://localhost:8000`

Interactive API documentation: `http://localhost:8000/docs`

## API Endpoints

### 1. Root Endpoint
```
GET /
```
Returns information about available endpoints.

### 2. Health Check
```
GET /api/v1/health
```
Returns API and MCP server status.

**Response:**
```json
{
  "status": "healthy",
  "api": "running",
  "mcp_server": "connected"
}
```

### 3. Track USPS Package
```
POST /api/v1/track
```

**Request Body:**
```json
{
  "tracking_id": "0123456789"
}
```

**Response (Success):**
```json
{
  "tracking_id": "0123456789",
  "status": "success",
  "details": {
    "current_location": "New York, NY",
    "estimated_delivery": "2026-03-17",
    "status": "In Transit",
    ...
  }
}
```

**Response (Error):**
```json
{
  "tracking_id": "0123456789",
  "status": "error",
  "error": "Tracking information not found"
}
```

## Usage Examples

### Using cURL

```bash
curl -X POST http://localhost:8000/api/v1/track \
  -H "Content-Type: application/json" \
  -d '{"tracking_id": "0123456789"}'
```

### Using Python Requests

```python
import requests

response = requests.post(
    "http://localhost:8000/api/v1/track",
    json={"tracking_id": "0123456789"}
)
print(response.json())
```

### Using JavaScript/Node.js

```javascript
const response = await fetch('http://localhost:8000/api/v1/track', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ tracking_id: '0123456789' }),
});

const data = await response.json();
console.log(data);
```

## MCP Server Integration

The application communicates with an MCP server using JSON-RPC over stdio. The MCP server should:

1. Accept connections via stdio
2. Implement a tool for getting USPS tracking information
3. Return tracking details in JSON format

### Example MCP Server Tool

Your MCP server should implement a tool similar to:

```
Tool Name: get_usps_tracking
Input: { "tracking_id": string }
Output: {
  "current_location": string,
  "status": string,
  "estimated_delivery": string,
  "events": [...]
}
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `MCP_SERVER_COMMAND` | Command to start the MCP server | Not set |
| `USPS_TRACKING_TOOL` | Name of the tracking tool on MCP server | `get_usps_tracking` |

## Project Structure

```
.
├── main.py              # FastAPI application
├── requirements.txt     # Python dependencies
└── README.md           # This file
```

## Error Handling

The API handles various error scenarios:

- **400 Bad Request**: Empty or invalid tracking ID
- **503 Service Unavailable**: MCP server not configured
- **500 Internal Server Error**: Communication failure with MCP server

## Development

### Running with auto-reload:
```bash
python main.py
```

### Accessing API documentation:
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## Troubleshooting

### MCP Server not connecting
1. Verify `MCP_SERVER_COMMAND` is set correctly
2. Check that the MCP server is valid and executable
3. Review logs for connection errors

### Tool not found
1. Ensure `USPS_TRACKING_TOOL` matches the tool name in your MCP server
2. Verify the MCP server implements the required tool

## Next Steps

1. Set up your MCP server
2. Configure environment variables
3. Run the application
4. Test endpoints using the provided examples

## License

MIT