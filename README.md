# dosrai.com

The DOSR-AI website: one static page (`index.html`) served by Vercel. `main` is production.

## IndexNow (tell Bing, Yandex and others a page changed)

The key file is `6243de029d7d66059449246100857538.txt` at the site root. It is a public check token, not a secret: it only proves we own dosrai.com.

Ping only **after** the change is live on https://dosrai.com (never from a preview), and only when a page really changed. Open
https://dosrai.com/6243de029d7d66059449246100857538.txt first and confirm it shows the key.

PowerShell:

```powershell
$body = @{ host = "dosrai.com"; key = "6243de029d7d66059449246100857538"; keyLocation = "https://dosrai.com/6243de029d7d66059449246100857538.txt"; urlList = @("https://dosrai.com/", "https://dosrai.com/llms.txt") } | ConvertTo-Json
Invoke-RestMethod -Method Post -Uri "https://api.indexnow.org/indexnow" -ContentType "application/json; charset=utf-8" -Body $body
```

Bash:

```bash
curl -s -o /dev/null -w "%{http_code}\n" -X POST https://api.indexnow.org/indexnow -H "Content-Type: application/json; charset=utf-8" -d '{"host":"dosrai.com","key":"6243de029d7d66059449246100857538","keyLocation":"https://dosrai.com/6243de029d7d66059449246100857538.txt","urlList":["https://dosrai.com/","https://dosrai.com/llms.txt"]}'
```

`200` or `202` means accepted. Add any new page URLs from `sitemap.xml` to `urlList`, and bump that page's `<lastmod>` in `sitemap.xml` when it changes. Google does not use IndexNow: for Google, use Search Console's URL Inspection, "Request indexing".
