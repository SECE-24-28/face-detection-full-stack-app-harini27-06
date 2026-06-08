import axios from "axios";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { imageUrl } = await req.json();

    const response = await axios.post(
      "https://api-us.faceplusplus.com/facepp/v3/detect",
      new URLSearchParams({
        api_key: process.env.FACE_API_KEY!,
        api_secret: process.env.FACE_API_SECRET!,
        image_url: imageUrl,

        // ADD THIS
        return_attributes:
          "gender,age,smiling,headpose,eyestatus",
      }),
      {
        headers: {
          "Content-Type":
            "application/x-www-form-urlencoded",
        },
      }
    );

    return NextResponse.json(response.data);
  } catch (error: any) {
    console.log(error?.response?.data || error);

    return NextResponse.json(
      {
        error:
          error?.response?.data?.error_message ||
          "Detection Failed",
      },
      { status: 500 }
    );
  }
}