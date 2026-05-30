/**
 * API Service layer for Shoaib Sultan's Portfolio
 */

export async function sendContactEmail(formData) {
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const data = await response.json();

    if (!response.ok) {
      // If error detail is an array (FastAPI Pydantic validation error lists)
      if (Array.isArray(data.detail)) {
        const errorMsgs = data.detail.map((err) => {
          const field = err.loc[err.loc.length - 1];
          const capitalizedField = field.charAt(0).toUpperCase() + field.slice(1);
          return `${capitalizedField}: ${err.msg}`;
        });
        throw new Error(errorMsgs.join(", "));
      }
      
      throw new Error(data.detail || "Failed to send message. Please try again.");
    }

    return { success: true, data };
  } catch (error) {
    console.error("API contact error:", error);
    throw error;
  }
}
