#!/bin/zsh
# Makes web-ready sizes of every photo in assets/photos/ (uses the Mac's built-in `sips`).
#
#   1. Put a photo in assets/photos/ with the name the page uses (see README.md).
#   2. Run:  ./optimize-images.sh
#
# For each photo it writes  name-800.jpg, name-1600.jpg, name-2400.jpg  (quality 92, never upscaled)
# and a  name.jpg  fallback capped at 1600px. Untouched originals go to assets/photos/originals/.

set -e
cd "${0:A:h}/assets/photos"
mkdir -p originals
setopt null_glob extended_glob

for src in *.(jpg|jpeg|JPG|JPEG|png|PNG|heic|HEIC); do
  [[ "$src" == *-(800|1600|2400).jpg ]] && continue
  name="${src%.*}"
  echo "→ $name"
  [[ -f "originals/$src" ]] || cp "$src" "originals/$src"
  orig="originals/$src"
  width=$(sips -g pixelWidth "$orig" | awk '/pixelWidth/ {print $2}')

  for w in 800 1600 2400; do
    out="$name-$w.jpg"
    # resize and encode in one pass so the image is only compressed once
    if (( width > w )); then
      sips -s format jpeg -s formatOptions 92 --resampleWidth $w "$orig" --out "$out" >/dev/null
    else
      sips -s format jpeg -s formatOptions 92 "$orig" --out "$out" >/dev/null
    fi
  done
  [[ "$src" != "$name.jpg" ]] && rm -f "$src"
  cp "$name-1600.jpg" "$name.jpg"
done
echo "Done."
