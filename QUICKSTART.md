# Quick Start Guide

Get the USPS Tracking API running in 5 minutes!

## Option 1: Quick Test with Mock Server (Recommended for Testing)

### 1. Install dependencies
```bash
pip install -r requirements.txt
```

### 2. Start the API (in Terminal 1)
```bash
MCP_SERVER_COMMAND="python mock_mcp_server.py" python main.py
```

The API will be available at `http://localhost:8000`

### 3. Test in another terminal (Terminal 2)
```bash
# Test with a predefined tracking ID
curl -X POST http://localhost:8000/api/v1/track \
  -H "Content-Type: application/json" \
  -d '{"tracking_id": "9400011899222123456789"}'
```

Expected response:
```json
{
  "tracking_id": "9400011899222123456789",
  "status": "success",
  "details": {
    "current_location": "New York, NY",
    "status": "In Transit",
    "estimated_delivery": "2026-03-17",
    "events": [...]
  }
}
```

### 4. Explore the API
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## Option 2: Using Python for Testing

```python
import requests

# Test the health check
response = requests.get('http://localhost:8000/api/v1/health')
print(response.json())

# Track a package
response = requests.post(
    'http://localhost:8000/api/v1/track',
    json={"tracking_id": "9400011899222123456789"}
)
print(response.json())
```

## Option 3: Using Node.js MCP Server

If you have a Node.js MCP server:

```bash
MCP_SERVER_COMMAND="node your-mcp-server.js" python main.py
```

## Option 4: Using Docker

### Build and run
```bash
docker build -t usps-tracking-api .

docker run -p 8000:8000 \
  -e MCP_SERVER_COMMAND="python mock_mcp_server.py" \
  usps-tracking-api
```

### Or use Docker Compose
```bash
MCP_SERVER_COMMAND="python mock_mcp_server.py" docker-compose up
```

## Available Test Tracking IDs (Mock Server)

When using the mock server, these tracking IDs have predefined responses:

- `9400011899222123456789` - In Transit (New York)
- `9400011899222123456790` - Out for Delivery (Los Angeles)
- `9400011899222123456791` - Delivered (Chicago)

Any other tracking ID will generate random tracking information.

## Troubleshooting

### Port 8000 already in use
```bash
# Use a different port
python -c "import main; import uvicorn; uvicorn.run(main.app, port=8001)"
```

### Import errors
```bash
# Reinstall dependencies
pip install --upgrade -r requirements.txt
```

### MCP server not connecting
```bash
# Check that your server command is correct
# For mock server:
MCP_SERVER_COMMAND="python mock_mcp_server.py" python main.py
```

## Next Steps

1. ✅ API is running with mock server
2. 📖 Read [INTEGRATION.md](INTEGRATION.md) to connect your own MCP server
3. 🧪 Create more comprehensive tests in [test_api.py](test_api.py)
4. 🚀 Deploy using Docker

## API Endpoints Quick Reference

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | / | Root endpoint with info |
| GET | /api/v1/health | Health check |
| POST | /api/v1/track | Get tracking details |

## Example Requests

### Check API health
```bash
curl http://localhost:8000/api/v1/health
```

### Track a package
```bash
curl -X POST http://localhost:8000/api/v1/track \
  -H "Content-Type: application/json" \
  -d '{"tracking_id": "9400011899222123456789"}'
```

### Using Python
```python
import requests
r = requests.post('http://localhost:8000/api/v1/track', 
                 json={'tracking_id': '9400011899222123456789'})
print(r.json())
```

## Need Help?

- Check [README.md](README.md) for full documentation
- See [INTEGRATION.md](INTEGRATION.md) for MCP server integration
- Review [main.py](main.py) for source code
