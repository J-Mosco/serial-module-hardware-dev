# Serial module

[![The serial module in 3D. Click to open.](outputs/preview.png)](https://j-mosco.github.io/serial-module-hardware-dev/)

### 👉 [Open the 3D view](https://j-mosco.github.io/serial-module-hardware-dev/)

Plug-in card with 8 encoder ports for the [open source robot controller](https://github.com/ExcessiveOverkill/controller-hardware-dev).

| | |
|---|---|
| Size | 85 × 100 mm, 4 layers |
| Parts | 562, $79.16 |

## Files

**[source](source)**: what you edit
- `kicad/`: the design. Open `Serial Module.kicad_pro` in KiCad 10.
- `sims/`: what the simulations change, and the chip models
- `board.json`: the text in the 3D view

**[outputs](outputs)**: what comes out
- `gerbers.zip`: send this to a PCB factory
- `bom.csv`: shopping list
- `assembly/`: for having a factory solder the parts on
- `3d-model.step`: the finished board, for CAD
- `schematic.pdf`: the schematic
- `sims/`: solved simulations

## Simulations

| [Circuit](https://j-mosco.github.io/serial-module-hardware-dev/#sim=circuit&n=8&type=biss) | [Heat](https://j-mosco.github.io/serial-module-hardware-dev/#sim=heat&n=8&type=biss) | [Field](https://j-mosco.github.io/serial-module-hardware-dev/#sim=magnetic&n=8&type=biss) |
|---|---|---|
| [![Voltages on the copper](outputs/sims/circuit.png)](https://j-mosco.github.io/serial-module-hardware-dev/#sim=circuit&n=8&type=biss) | [![Temperatures](outputs/sims/heat.png)](https://j-mosco.github.io/serial-module-hardware-dev/#sim=heat&n=8&type=biss) | [![Magnetic field](outputs/sims/magnetic.png)](https://j-mosco.github.io/serial-module-hardware-dev/#sim=magnetic&n=8&type=biss) |

Every board uses this same layout. The [tools](https://github.com/J-Mosco/serial-module-hardware-dev/tree/gh-pages/tools) rebuild `outputs` and the 3D view from `source`.

Designed by [Excessive Overkill](https://github.com/ExcessiveOverkill). Layout by [J-Mosco](https://github.com/J-Mosco). [License](license.md): CERN-OHL-W v2.
