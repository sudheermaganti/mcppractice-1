"""
Test script for USPS Tracking API

Run this script to test the API endpoints:
python test_api.py
"""

import requests
import json
import sys

BASE_URL = "http://localhost:8000"

def test_root():
    """Test root endpoint"""
    print("\n=== Testing Root Endpoint ===")
    response = requests.get(f"{BASE_URL}/")
    print(f"Status Code: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}")
    return response.status_code == 200

def test_health():
    """Test health check endpoint"""
    print("\n=== Testing Health Check ===")
    response = requests.get(f"{BASE_URL}/api/v1/health")
    print(f"Status Code: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}")
    return response.status_code == 200

def test_track_valid():
    """Test tracking with valid tracking ID"""
    print("\n=== Testing Track Endpoint (Valid ID) ===")
    payload = {"tracking_id": "9400011899222123456789"}
    response = requests.post(
        f"{BASE_URL}/api/v1/track",
        json=payload,
        headers={"Content-Type": "application/json"}
    )
    print(f"Status Code: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}")
    return response.status_code == 200

def test_track_invalid():
    """Test tracking with empty tracking ID"""
    print("\n=== Testing Track Endpoint (Invalid ID) ===")
    payload = {"tracking_id": ""}
    response = requests.post(
        f"{BASE_URL}/api/v1/track",
        json=payload,
        headers={"Content-Type": "application/json"}
    )
    print(f"Status Code: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}")
    return response.status_code == 400

def test_track_missing_field():
    """Test tracking with missing tracking_id field"""
    print("\n=== Testing Track Endpoint (Missing Field) ===")
    payload = {}
    response = requests.post(
        f"{BASE_URL}/api/v1/track",
        json=payload,
        headers={"Content-Type": "application/json"}
    )
    print(f"Status Code: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}")
    return response.status_code >= 400

def main():
    """Run all tests"""
    print("=" * 50)
    print("USPS Tracking API Test Suite")
    print("=" * 50)
    print(f"Testing endpoint: {BASE_URL}")
    
    tests = [
        ("Root endpoint", test_root),
        ("Health check", test_health),
        ("Track valid ID", test_track_valid),
        ("Track invalid ID", test_track_invalid),
        ("Track missing field", test_track_missing_field),
    ]
    
    results = []
    for test_name, test_func in tests:
        try:
            passed = test_func()
            results.append((test_name, "PASSED" if passed else "FAILED"))
        except requests.exceptions.ConnectionError:
            print(f"\nERROR: Could not connect to {BASE_URL}")
            print("Is the API running? Start it with: python main.py")
            sys.exit(1)
        except Exception as e:
            print(f"\nERROR: {str(e)}")
            results.append((test_name, "ERROR"))
    
    print("\n" + "=" * 50)
    print("Test Results Summary")
    print("=" * 50)
    for test_name, result in results:
        status_symbol = "✓" if result == "PASSED" else "✗"
        print(f"{status_symbol} {test_name}: {result}")
    
    print("=" * 50)

if __name__ == "__main__":
    main()
