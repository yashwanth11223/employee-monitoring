import {connectDB} from "@/lib/mongodb";
import Employee from "@/models/Employee";
import { NextResponse } from "next/server";


// UPDATE EMPLOYEE
export async function PUT(req, context) {

  try {

    await connectDB();

    const { id } = await context.params;
    const data = await req.json();

    const updatedEmployee = await Employee.findByIdAndUpdate(
      id,
      data,
      { new: true }
    );

    if (!updatedEmployee) {
      return NextResponse.json(
        { message: "Employee not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(updatedEmployee);

  } catch (error) {

    return NextResponse.json(
      { error: "Update failed" },
      { status: 500 }
    );

  }

}


// DELETE EMPLOYEE
export async function DELETE(req, context) {

  try {

    await connectDB();

    const { id } = await context.params;

    const deletedEmployee = await Employee.findByIdAndDelete(id);

    if (!deletedEmployee) {
      return NextResponse.json(
        { message: "Employee not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      message: "Employee deleted successfully"
    });

  } catch (error) {

    return NextResponse.json(
      { error: "Delete failed" },
      { status: 500 }
    );

  }

}