
import { NextResponse } from "next/server";
import { auth } from "../../../../auth";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    // Get the current session
    const session = await auth();

    // Check whether user is logged in
    if (!session?.user?.id) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    // Fetch transactions of logged-in user
    const transactions = await prisma.transaction.findMany({
      where: {
        userId: session.user.id,
      },
      orderBy: {
        date: "desc",
      },
    });

    return NextResponse.json(
      { transactions },
      { status: 200 }
    );

  } catch (error) {
    console.error("GET transactions error:", error);

    return NextResponse.json(
      { message: "Failed to fetch transactions" },
      { status: 500 }
    );
  }
}


export async function POST(request: Request) {
  try {
    // Get logged-in user
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    // Get data sent by frontend
    const body = await request.json();

    const { title, amount, type, category, date } = body;
    console.log("Received transaction:", {
  title,
  amount,
  type,
  category,
  date,
});
    // Basic validation
    if (!title || !amount || !type || !category) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      );
    }

    if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
      return NextResponse.json(
        { message: "Amount must be greater than zero" },
        { status: 400 }
      );
    }

    if (!["INCOME", "EXPENSE"].includes(type)) {
      return NextResponse.json(
        { message: "Invalid transaction type" },
        { status: 400 }
      );
    }

    // Create transaction
    const transaction = await prisma.transaction.create({
      data: {
        title,
        amount: Number(amount),
        type,
        category,
        date: date ? new Date(date) : new Date(),
        userId: session.user.id,
      },
    });

    return NextResponse.json(
      {
        message: "Transaction created successfully",
        transaction,
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("POST transaction error:", error);

    return NextResponse.json(
      { message: "Failed to create transaction" },
      { status: 500 }
    );
  }
}