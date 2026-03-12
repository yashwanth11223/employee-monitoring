import {connectDB} from "@/lib/mongodb";
import Employee from "@/models/Employee";
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";


// GET EMPLOYEES FOR CURRENT USER
export async function GET() {

  try {

    await connectDB();

    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const employees = await Employee.find({
      userId: session.user.email
    });

    return NextResponse.json(employees);

  } catch (error) {

    return NextResponse.json(
      { error: "Failed to fetch employees" },
      { status: 500 }
    );

  }

}


// CREATE EMPLOYEE
export async function POST(req) {

  try {

    await connectDB();

    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const data = await req.json();

    const employee = await Employee.create({
      ...data,
      userId: session.user.email
    });

    return NextResponse.json(employee);

  } catch (error) {

    console.log(error);

    return NextResponse.json(
      { error: "Failed to create employee" },
      { status: 500 }
    );

  }

}