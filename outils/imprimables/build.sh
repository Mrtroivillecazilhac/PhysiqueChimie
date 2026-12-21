#!/bin/bash
# usage: build.sh page.html ...
cd /home/claude/imprim
python3 convert.py "$@" > /tmp/bases.txt || exit 1
cd build
for b in $(cat /tmp/bases.txt); do
  rm -f $b.pdf; xelatex -interaction=nonstopmode $b.tex >/dev/null 2>&1; xelatex -interaction=nonstopmode $b.tex >/dev/null 2>&1
  e=$(grep -c "^!" $b.log); echo "$b pages=$(pdfinfo $b.pdf 2>/dev/null|grep Pages|awk '{print $2}') err=$e"
  [ "$e" != "0" ] && grep -m2 -A2 "^!" $b.log
done
