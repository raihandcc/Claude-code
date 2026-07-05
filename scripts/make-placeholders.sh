#!/usr/bin/env bash
# Generates the abstract warm-light placeholder images that ship at the
# local /public/images paths until real photographs replace them.
# Requires ffmpeg. Usage: bash scripts/make-placeholders.sh
set -euo pipefail

cd "$(dirname "$0")/.."
mkdir -p public/images/maternity public/images/portrait

# Soft elliptical golden glow on warm matte black, plus vignette and grain.
# args: out W H glow_x glow_y sigma_x sigma_y warmth(0.8-1.2)
make_img() {
  local out=$1 W=$2 H=$3 gx=$4 gy=$5 sx=$6 sy=$7 warm=$8
  ffmpeg -hide_banner -loglevel error -y \
    -f lavfi -i "color=c=black:s=${W}x${H},format=rgb24" \
    -vf "geq=\
r='st(0, exp(-(pow((X-${gx})/${sx},2)+pow((Y-${gy})/${sy},2)))); st(1, exp(-(pow((X-${gx})/(${sx}*0.38),2)+pow((Y-${gy})/(${sy}*0.38),2)))); clip(26 + ${warm}*(150*ld(0) + 70*ld(1)), 0, 255)':\
g='st(0, exp(-(pow((X-${gx})/${sx},2)+pow((Y-${gy})/${sy},2)))); st(1, exp(-(pow((X-${gx})/(${sx}*0.38),2)+pow((Y-${gy})/(${sy}*0.38),2)))); clip(20 + ${warm}*(108*ld(0) + 58*ld(1)), 0, 255)':\
b='st(0, exp(-(pow((X-${gx})/${sx},2)+pow((Y-${gy})/${sy},2)))); st(1, exp(-(pow((X-${gx})/(${sx}*0.38),2)+pow((Y-${gy})/(${sy}*0.38),2)))); clip(15 + ${warm}*(56*ld(0) + 34*ld(1)), 0, 255)',\
vignette=PI/4.8,noise=alls=5:allf=t+u,format=yuvj420p" \
    -frames:v 1 -q:v 3 "$out"
  echo "made $out"
}

#          out                              W    H    gx    gy    sx   sy   warm
make_img "public/images/hero.jpg"          2400 1350 1560  620  760  560  1.0
make_img "public/images/about.jpg"         1200 1500  420  540  420  520  0.9
make_img "public/images/maternity/001.jpg" 1200 1600  680  620  430  560  1.0
make_img "public/images/maternity/002.jpg" 1200 1600  430  980  520  470  1.1
make_img "public/images/maternity/003.jpg" 1200 1600  760 1080  400  620  0.85
make_img "public/images/portrait/001.jpg"  1200 1600  560  520  480  430  1.0
make_img "public/images/portrait/002.jpg"  1200 1600  830  780  380  600  0.8
make_img "public/images/portrait/003.jpg"  1200 1600  400 1020  560  460  1.05
