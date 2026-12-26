#!/usr/bin/env bash
# Solves every sim for a board and writes outputs/sims.   ./run.sh ../path/to/repo
# Needs: KiCad 10, ngspice, Python with `pip install numpy scipy pyamg numba pillow`. KIPY = a Python that can `import pcbnew`. NGSPICE = the ngspice program.
# About 20 minutes on 16 cores. The solved files stay in work/ so one step can be run again on its own.
set -euo pipefail; repo=$(realpath "$1"); cd "$(dirname "$0")"; PY=${PY:-python3}; KIPY=${KIPY:-python3}; w=../work/sims; mkdir -p "$w"; pro=$(ls "$repo"/source/kicad/*.kicad_pro); base="${pro%.kicad_pro}"; export OMP_NUM_THREADS=1
kicad-cli sch export netlist --format kicadxml -o "$w/net.xml" "$base.kicad_sch" >/dev/null
$KIPY geometry.py "$base.kicad_pcb" "$w/geometry.json"
[ -f ../work/parts.json ] || { echo "run ../build.sh once first: it measures the parts"; exit 1; }
"$PY" circuit.py "$repo" "$w/net.xml" "$w/circuit"
CELL=.5 "$PY" heat.py "$repo" "$w/geometry.json" ../work/parts.json "$w/circuit" "$w/heat.npz"
"$PY" magnetic.py "$repo" "$w/geometry.json" "$w/net.xml" "$w/circuit" "$w/magnetic.npz"
"$PY" electric.py "$repo" "$w/geometry.json" "$w/net.xml" "$w/circuit" "$w/electric.npz"
"$PY" pack.py "$repo" "$w/circuit" "$w/heat.npz" "$w/magnetic.npz" "$w/electric.npz"
