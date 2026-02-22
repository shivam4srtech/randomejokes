import { NextResponse } from "next/server";
import { jokes } from "./data";

export async function GET() {
  // Logic to pick a random joke
  const randomIndex = Math.floor(Math.random() * jokes.length);
  const randomJoke = jokes[randomIndex];

  // Return the joke as JSON
  return NextResponse.json(randomJoke);
}