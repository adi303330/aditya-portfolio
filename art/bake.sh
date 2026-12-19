set -e
for p in '48 48' '24 24' '0 0' '1 12' '13 23' '25 36' '37 47';do
 set -- $p
 W=960 N=14 FIRST=$1 LAST=$2 blender -b -t 8 -P render.py >>render.log
 for n in $(seq $1 $2);do convert frame$n.png -resize 860x860 -quality 86 ../frames/$n.webp;done
done
