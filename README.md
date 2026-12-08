# LifeGaugebreeze Tank Saver review website

## Before publishing
1. Replace `YOUR-DEPLOYED-DOMAIN` in all files with your address, without `https://`.
   Project site: `username.github.io/repository`. User site or custom domain: just the host.
   Linux: `sed -i "s#YOUR-DEPLOYED-DOMAIN#your-address#g" *.html sitemap.xml robots.txt`
   (macOS: use `sed -i ''`.)
2. Confirm the order link, hero image, prices, shipping and guarantee yourself. The reference website could not be opened when this was built.
3. Add your own contact details to `contact.html` if you can answer enquiries.

## Publish on GitHub Pages
1. Create a repository and upload the contents of this folder (including `.nojekyll`) to its root.
2. Settings → Pages → Deploy from a branch → `main` / root.
3. Open the published address and test the links, then submit `sitemap.xml` in Google Search Console and Bing Webmaster Tools.

On a project site, `robots.txt` is not at the host root, so it does not control crawling of the `github.io` host.
The 404 page guesses the project path on `github.io`; check it after deploying.
