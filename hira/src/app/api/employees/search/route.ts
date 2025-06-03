import { NextRequest, NextResponse } from 'next/server';

// Define types for the API
interface Employee {
  id: number;
  name: string;
  skills: string[];
  experience_years: number;
  projects: string[];
  availability: string;
}

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const skill = searchParams.get('skill');
    const minExperience = searchParams.get('min_experience') || '0';

    if (!skill) {
      return NextResponse.json(
        { error: 'Skill parameter is required' },
        { status: 400 }
      );
    }

    // Replace this URL with your actual backend API endpoint
    const BACKEND_API_URL = process.env.BACKEND_API_URL || 'http://localhost:8000';
    
    const response = await fetch(
      `${BACKEND_API_URL}/employees/search?skill=${encodeURIComponent(skill)}&min_experience=${minExperience}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: Employee[] = await response.json();
    return NextResponse.json(data);
    
  } catch (error) {
    console.error('Employee Search API Error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}