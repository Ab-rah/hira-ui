import { NextRequest, NextResponse } from 'next/server';

// Define types for the API
interface ChatRequest {
  query: string;
}

interface ChatResponse {
  query: string;
  response: string;
  candidates_found: number;
}

export async function POST(request: NextRequest) {
  try {
    const body: ChatRequest = await request.json();
    
    // Replace this URL with your actual backend API endpoint
    const BACKEND_API_URL = process.env.BACKEND_API_URL || 'http://localhost:8000';
    
    const response = await fetch(`${BACKEND_API_URL}/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: ChatResponse = await response.json();
    return NextResponse.json(data);
    
  } catch (error) {
    console.error('Chat API Error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}