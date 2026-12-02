# RpAdmin Docs site

Static, self-contained MTA:SA setup guide for `https://docs.rpadmin.mtarg.xyz`.
The original screenshots remain in `Quick/`; only the public landing screenshot
and generic product illustrations are copied into this site. Screenshots that
contained server keys, UUIDs, addresses, or account details are intentionally
not published.

## Deploy from GitHub with Cloudflare Pages

1. Create a separate GitHub repository for the docs site.
2. Upload the **contents of this `docs-site` folder** to the repository root.
3. In Cloudflare, open **Workers & Pages → Create → Pages → Connect to Git**.
4. Choose the docs repository. Use no framework and no build command; set the
   build output directory to `/` (or leave it as the repository root).
5. After the first successful deployment, open the Pages project's
   **Custom domains** settings and add `docs.rpadmin.mtarg.xyz`.
6. Follow Cloudflare's DNS prompt for the subdomain, wait for the certificate,
   then test `https://docs.rpadmin.mtarg.xyz`.
7. Keep this docs project separate from the main RpAdmin panel project.

The main site's landing navigation already links to the docs subdomain. That
link works after the Pages custom domain is active.

## Local preview

From this directory, run:

```powershell
python -m http.server 4188
```

Then open `http://127.0.0.1:4188`.
