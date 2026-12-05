export async function onRequestGet(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const code = url.searchParams.get("code");

  if (!code) {
    return new Response("Missing OAuth code.", { status: 400 });
  }

  if (!env.GITHUB_CLIENT_ID || !env.GITHUB_CLIENT_SECRET) {
    return new Response("Missing GITHUB_CLIENT_ID or GITHUB_CLIENT_SECRET.", { status: 500 });
  }

  const tokenRes = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      client_id: env.GITHUB_CLIENT_ID,
      client_secret: env.GITHUB_CLIENT_SECRET,
      code,
    }),
  });

  const data = await tokenRes.json();
  if (!tokenRes.ok || data.error || !data.access_token) {
    return new Response(
      `GitHub OAuth error: ${data.error_description || data.error || "Unknown error"}`,
      { status: 400 }
    );
  }

  const payload = JSON.stringify({
    token: data.access_token,
    provider: "github",
  });

  const html = `<!DOCTYPE html>
<html>
<head><meta charset="utf-8" /><title>Authorizing...</title></head>
<body>
<script>
(function () {
  const payload = ${payload};
  function receiveMessage(e) {
    if (window.opener) {
      window.opener.postMessage(
        "authorization:github:success:" + JSON.stringify(payload),
        e.origin
      );
      window.close();
    }
  }
  window.addEventListener("message", receiveMessage, false);
  if (window.opener) {
    window.opener.postMessage("authorizing:github", "*");
  }
})();
</script>
</body>
</html>`;

  return new Response(html, {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
