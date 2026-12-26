# JCMontesHerrera

Personal site: https://jcmontesherrera.github.io/

GitHub Pages serves these files from `master`. There is no build step. Edit a file, commit, and push.

## Preview

Open `index.html` in a browser, or run:

```bash
python -m http.server 8080
```

Then go to http://localhost:8080

## Files

| File | Role |
| --- | --- |
| `index.html` | Home |
| `writings.html` | Essay index. Full texts stay on Medium. |
| `photographs.html` | Links to Flickr, Instagram, and Shopify. |
| `science.html` | Papers, protocols, code, and data. |
| `cv.html` | CV |
| `palettes.html` | Pelagic night and Pilbara day colour record |
| `404.html` | Page GitHub shows for a bad address |
| `styles.css` | Colour, type, and layout |
| `assets/palette.js` | Night and day switch |
| `assets/lang.js` | English and Spanish switch |
| `assets/mark.svg` | Tab icon |
| `.nojekyll` | Tells GitHub to serve the files as they are |
| `check_site.py` | Checks Shop links, matching headers, and Spanish strings |

The header is copied in every HTML file. If you change the menu, change it in all of them.

## Edit

To change a sentence, edit the HTML and refresh. If the sentence is on the Spanish site too, add the same English text to `assets/lang.js`.

Then run:

```bash
python check_site.py
```

Shop links go to https://jcmontesherrera.myshopify.com/. Checkout stays there.

Official photographs stay on Flickr, Instagram, and Shopify. Do not copy that gallery into this repo.

A custom domain can point here later. GitHub Pages remains the host.
