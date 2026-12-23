#!/bin/sh
# Compile les séries de 1ère spé et copie les PDF dans imprimables/
cd "$(dirname "$0")" && T=$(mktemp -d)
for f in serie-*.tex; do n=${f%.tex}
  for i in 1 2; do xelatex -interaction=nonstopmode -output-directory="$T" "$f" >/dev/null; done
  echo "$n"; grep -E '^!|Missing char|Overfull .hbox \(([5-9]|[0-9]{2,})' "$T/$n.log" | sort | uniq -c
  cp "$T/$n.pdf" ../../../imprimables/; pdfinfo "$T/$n.pdf" | grep Pages
done
