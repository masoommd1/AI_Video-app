import { connectToDatabase } from "@/lib/db";
import User from "@/model/user";
import { error } from "console";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    // get data from frontend
    const { email, password } = await request.json();

    // validation
    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and Password is required" },
        { status: 400 }
      );
    }
     
    // check for db connetion
    await connectToDatabase();
    
    // check existing user
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { error: "User already registered" },
        { status: 400 }
      );
    }

    // create User
    await User.create({
        email,
        password,
    })

    return NextResponse.json(
         {message: "User registered Successfully" },
        { status: 200 }
    )
    
  } catch (error) {
    console.log("error in Registerion ",error);
    return NextResponse.json(
         {message: "User registration Failed " },
        { status: 200 }
    )
    
  }
}
