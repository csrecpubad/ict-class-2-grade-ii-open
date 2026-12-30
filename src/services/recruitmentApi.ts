
import { API_URL } from "../config/api";

export interface SubmissionResponse {
  success: boolean;
  message: string;
}

export async function submitApplication(
  data: Record<string, string>
): Promise<SubmissionResponse> {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify(data),
    });

    const result: SubmissionResponse = await response.json();

    console.log("Server response:", result);

    return {
      success: result.success,
      message:
        result.message ||
        (result.success
          ? "Application submitted successfully."
          : "Application submission failed."),
    };

  } catch (error) {
    console.error("Application submission error:", error);

    return {
      success: false,
      message:
        "Unable to connect to the application server. Please try again.",
    };
  }
}
