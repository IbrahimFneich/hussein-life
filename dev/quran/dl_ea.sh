# Recitation sources for this page; run from anywhere. 3:61 and 33:33a clips are copied from mohammad-life/audio/q (same fragments).
# Full ayahs (3 reciters) come from everyayah's per-ayah files; partial ayahs (Basit + Minshawi) are cut by cut.py from quran.com's
# per-ayah files and their word segments (qdc/seg-R-S-A.json). w-S-A.json = quran.com's word list of each ayah (verses.py checks frags on it).
cd "$(dirname "$0")" && mkdir -p ea qdc
for k in 46:15 3:61 33:33 28:22 28:21 28:41 3:178 3:179 39:42 57:22 33:23; do
  f=w-${k/:/-}.json; [ -s $f ] || curl -s -f -m 60 -o $f "https://api.quran.com/api/v4/verses/by_key/$k?words=true&word_fields=text_imlaei_simple,text_uthmani" || echo FAIL words $k
done
for k in 028021 028022 028041 057022; do
  for d in Abdul_Basit_Murattal_192kbps:basit Minshawy_Murattal_128kbps:minshawi Parhizgar_48kbps:parhizgar; do
    f=${d%%:*}; r=${d##*:}; [ -s ea/$r-$k.mp3 ] || curl -s -f -m 60 -o ea/$r-$k.mp3 https://everyayah.com/data/$f/$k.mp3 || echo FAIL $r $k
  done
done
for k in 46:15 3:178 3:179 39:42 33:23; do
  su=${k%%:*}; ay=${k##*:}; n=$(printf '%03d%03d' $su $ay)
  [ -s ea/qc-basit-$n.mp3 ] || curl -s -f -m 120 -o ea/qc-basit-$n.mp3 https://verses.quran.com/AbdulBaset/Murattal/mp3/$n.mp3 || echo FAIL qc basit $k
  [ -s ea/qc-minshawi-$n.mp3 ] || curl -s -f -m 120 -o ea/qc-minshawi-$n.mp3 https://verses.quran.com/Minshawi/Murattal/mp3/$n.mp3 || echo FAIL qc minshawi $k
  for r in 2 9; do [ -s qdc/seg-$r-$su-$ay.json ] || curl -s -f -m 60 -o qdc/seg-$r-$su-$ay.json "https://api.quran.com/api/v4/verses/by_key/$k?audio=$r" || echo FAIL seg $r $k; done
done
echo done
