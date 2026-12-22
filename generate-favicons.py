"""
Optional Favicon Validator & Multi-Size Generator for Mahavir Khakhra Gruh Udhyog.

Usage (in your site root folder next to logo.png):
    pip install pillow
    python generate-favicons.py

This checks whether logo.png is genuinely a PNG and square (1:1), warns if misnamed,
and generates true resized favicon.ico, 48x48, 96x96, 180x180, 192x192, and 512x512 icons.
"""
import os
import sys

try:
    from PIL import Image
except ImportError:
    print("Pillow is required. Install it with: pip install pillow")
    sys.exit(1)

LOGO_PATH = "logo.png"
if not os.path.exists(LOGO_PATH):
    print(f"Error: {LOGO_PATH} not found in the current folder.")
    sys.exit(1)

img = Image.open(LOGO_PATH)
print(f"Detected format : {img.format}")
print(f"Dimensions      : {img.width} x {img.height}")

if img.format != "PNG":
    print(f"WARNING: logo.png is actually {img.format}, NOT PNG! Google can reject a favicon with a mismatched MIME type.")

if img.width != img.height:
    print("WARNING: logo.png is NOT square (1:1)! Google requires a square 1:1 favicon.")
    side = max(img.width, img.height)
    canvas = Image.new("RGBA", (side, side), (250, 247, 242, 255))
    rgba = img.convert("RGBA")
    canvas.paste(rgba, ((side - img.width) // 2, (side - img.height) // 2), rgba)
    base = canvas
    print(f"Center-padded to square canvas: {side} x {side}")
else:
    base = img.convert("RGBA")

# Generate crisp square PNG icons
sizes = {
    "favicon-48x48.png": 48,
    "favicon-96x96.png": 96,
    "apple-touch-icon.png": 180,
    "icon-192.png": 192,
    "icon-512.png": 512,
}
for out_name, px in sizes.items():
    resized = base.resize((px, px), Image.Resampling.LANCZOS)
    resized.save(out_name, format="PNG", optimize=True)
    print(f"Created {out_name} ({px}x{px})")

# Generate multi-resolution favicon.ico (16, 32, 48)
base.save("favicon.ico", format="ICO", sizes=[(16, 16), (32, 32), (48, 48)])
print("Created favicon.ico (16x16, 32x32, 48x48)")

print("\nDone! Optional HTML <head> replacement (only use after uploading the generated files):")
print('  <link rel="icon" href="https://mahavirkhakhra.vercel.app/favicon.ico" sizes="48x48" />')
print('  <link rel="icon" type="image/png" sizes="96x96" href="https://mahavirkhakhra.vercel.app/favicon-96x96.png" />')
print('  <link rel="icon" type="image/png" sizes="48x48" href="https://mahavirkhakhra.vercel.app/favicon-48x48.png" />')
print('  <link rel="apple-touch-icon" sizes="180x180" href="https://mahavirkhakhra.vercel.app/apple-touch-icon.png" />')
print('\nAnd update site.webmanifest icons to use /icon-192.png (192x192) and /icon-512.png (512x512).')
