exports.handler = async (event) => {
  const headers = {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  };

  if (event.httpMethod !== "POST") {
    return { statusCode: 405, headers, body: JSON.stringify({ message: "Method not allowed" }) };
  }

  try {
    let payload;
    try {
      payload = JSON.parse(event.body || "{}");
    } catch {
      return { statusCode: 400, headers, body: JSON.stringify({ message: "Invalid JSON body" }) };
    }

    const { token, action } = payload;
    const secret = process.env.RECAPTCHA_SECRET_KEY;
    const minimumScore = Number(process.env.RECAPTCHA_MIN_SCORE || 0.5);

    if (!secret) {
      return { statusCode: 500, headers, body: JSON.stringify({ message: "Server configuration error: reCAPTCHA secret is not set." }) };
    }
    if (typeof token !== "string" || !token || typeof action !== "string" || !action) {
      return { statusCode: 400, headers, body: JSON.stringify({ message: "Token or action missing" }) };
    }
    if (!["page_view", "form_submit"].includes(action)) {
      return { statusCode: 400, headers, body: JSON.stringify({ message: "Unsupported action" }) };
    }

    const googleResponse = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret, response: token })
    });

    if (!googleResponse.ok) {
      throw new Error("Google reCAPTCHA service is temporarily unavailable.");
    }

    const data = await googleResponse.json();
    const score = typeof data.score === "number" ? data.score : 0;
    const verified = data.success === true && data.action === action && score >= minimumScore;

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ verified, score, action: data.action || null })
    };
  } catch (error) {
    // Keep secret values and internal details out of the public response.
    return {
      statusCode: 502,
      headers,
      body: JSON.stringify({ verified: false, message: "reCAPTCHA verification could not be completed. Please try again." })
    };
  }
};
