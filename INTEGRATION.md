# MCP Server Integration Guide

This guide shows how to integrate this USPS Tracking API with different MCP servers.

## How It Works

The application:
1. Receives a USPS tracking ID via HTTP POST request
2. Spawns the MCP server process (if not already running)
3. Calls the configured tool on the MCP server via JSON-RPC over stdio
4. Returns the tracking information to the client

## Integration Steps

### 1. Prepare Your MCP Server

Your MCP server must:
- Accept stdio input/output
- Implement a tool that takes a tracking ID and returns tracking details
- Respond with JSON-RPC 2.0 format

Example tool interface:
```json
{
  "name": "get_usps_tracking",
  "description": "Get USPS tracking information for a package",
  "inputSchema": {
    "type": "object",
    "properties": {
      "tracking_id": {
        "type": "string",
        "description": "The USPS tracking ID"
      }
    },
    "required": ["tracking_id"]
  }
}
```

### 2. Configure the Application

Set the following environment variables:

```bash
# The command to start your MCP server
export MCP_SERVER_COMMAND="node server.js"

# The name of the tracking tool in your MCP server
export USPS_TRACKING_TOOL="get_usps_tracking"
```

### 3. Run the Application

```bash
python main.py
```

### 4. Test the Integration

```bash
curl -X POST http://localhost:8000/api/v1/track \
  -H "Content-Type: application/json" \
  -d '{"tracking_id": "9400011899222123456789"}'
```

## Example MCP Server Implementations

### Example 1: Simple Node.js MCP Server

```javascript
// mcp-server.js
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  terminal: false
});

// Tool: get_usps_tracking
function getUSPSTracking(trackingId) {
  // Simulate API call to USPS
  return {
    current_location: "New York, NY",
    status: "In Transit",
    estimated_delivery: "2026-03-17",
    events: [
      {
        timestamp: "2026-03-15 14:30:00",
        location: "New York, NY",
        status: "Arrived at facility"
      }
    ]
  };
}

rl.on('line', (line) => {
  try {
    const request = JSON.parse(line);
    
    if (request.method === 'tools/call') {
      const toolName = request.params.name;
      const args = request.params.arguments;
      
      let result;
      if (toolName === 'get_usps_tracking') {
        result = getUSPSTracking(args.tracking_id);
      } else {
        throw new Error(`Unknown tool: ${toolName}`);
      }
      
      const response = {
        jsonrpc: "2.0",
        id: request.id,
        result: result
      };
      console.log(JSON.stringify(response));
    }
  } catch (error) {
    console.error(JSON.stringify({
      jsonrpc: "2.0",
      error: error.message
    }));
  }
});
```

Run it:
```bash
export MCP_SERVER_COMMAND="node mcp-server.js"
python main.py
```

### Example 2: Python MCP Server

```python
# mcp_server.py
import sys
import json

def get_usps_tracking(tracking_id):
    """Get USPS tracking information"""
    # Replace with actual USPS API call
    return {
        "tracking_id": tracking_id,
        "current_location": "New York, NY",
        "status": "In Transit",
        "estimated_delivery": "2026-03-17",
        "events": [
            {
                "timestamp": "2026-03-15 14:30:00",
                "location": "New York, NY",
                "status": "Arrived at facility"
            }
        ]
    }

def main():
    for line in sys.stdin:
        try:
            request = json.loads(line)
            
            if request.get("method") == "tools/call":
                tool_name = request["params"]["name"]
                arguments = request["params"]["arguments"]
                
                if tool_name == "get_usps_tracking":
                    result = get_usps_tracking(arguments["tracking_id"])
                else:
                    raise ValueError(f"Unknown tool: {tool_name}")
                
                response = {
                    "jsonrpc": "2.0",
                    "id": request["id"],
                    "result": result
                }
                print(json.dumps(response))
                sys.stdout.flush()
        except Exception as e:
            error_response = {
                "jsonrpc": "2.0",
                "error": str(e)
            }
            print(json.dumps(error_response))
            sys.stderr.flush()

if __name__ == "__main__":
    main()
```

Run it:
```bash
export MCP_SERVER_COMMAND="python mcp_server.py"
python main.py
```

### Example 3: Real USPS API Integration

```python
# mcp_server_real_usps.py
import sys
import json
import requests

USPS_API_KEY = "your_api_key"
USPS_API_URL = "https://production.shippingapis.com/ShippingAPI.dll"

def get_usps_tracking(tracking_id):
    """Get real USPS tracking using USPS Web Tools API"""
    try:
        # USPS requires XML request
        xml_request = f"""<?xml version="1.0" encoding="UTF-8"?>
        <TrackRequest USERID="{USPS_API_KEY}">
            <TrackID ID="{tracking_id}"/>
        </TrackRequest>"""
        
        response = requests.post(
            USPS_API_URL,
            data=xml_request,
            params={"API": "TrackV2"}
        )
        
        # Parse XML response (simplified)
        return {
            "tracking_id": tracking_id,
            "current_location": "Processing",
            "status": "In Transit",
            "raw_response": response.text
        }
    except Exception as e:
        return {
            "error": str(e),
            "tracking_id": tracking_id
        }

def main():
    for line in sys.stdin:
        try:
            request = json.loads(line)
            
            if request.get("method") == "tools/call":
                tool_name = request["params"]["name"]
                arguments = request["params"]["arguments"]
                
                if tool_name == "get_usps_tracking":
                    result = get_usps_tracking(arguments["tracking_id"])
                else:
                    raise ValueError(f"Unknown tool: {tool_name}")
                
                response = {
                    "jsonrpc": "2.0",
                    "id": request["id"],
                    "result": result
                }
                print(json.dumps(response))
                sys.stdout.flush()
        except Exception as e:
            error_response = {
                "jsonrpc": "2.0",
                "error": str(e)
            }
            print(json.dumps(error_response))
            sys.stderr.flush()

if __name__ == "__main__":
    main()
```

## Troubleshooting

### "MCP server not configured" error
- Ensure `MCP_SERVER_COMMAND` environment variable is set
- Verify the command is correct and the server executable exists

### "Failed to communicate with MCP server"
- Check that the MCP server outputs valid JSON-RPC responses
- Ensure the server properly handles stdin/stdout
- Look at server logs for errors

### Tool not found / Unknown tool error
- Ensure the tool name in `USPS_TRACKING_TOOL` matches your server
- Verify your MCP server implements the required tool

### Connection timeouts
- Your MCP server might be taking too long to respond
- Increase timeout in the MCPClient class if needed
- Profile your USPS API calls for performance

## Next Steps

1. Choose which MCP server implementation fits your use case
2. Deploy your MCP server
3. Configure the FastAPI app with your server details
4. Test the integration end-to-end
