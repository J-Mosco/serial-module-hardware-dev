# Simulations

[Open them in 3D](https://j-mosco.github.io/serial-module-hardware-dev/#sim=heat&n=8&type=biss). You choose how many ports are in use and what is plugged in.

| All 8 ports | Power in | Lost on the board | Hottest part | Magnetic field, 1 cm above |
|---|---|---|---|---|
| RS-485 | 7.9 W | 2.9 W | 73 °C (U65) | 1.3 µT |
| SSI | 14.5 W | 3.9 W | 60 °C (R123) | 0.45 µT |
| EnDat 2.2 | 8.8 W | 4.3 W | 69 °C (U65) | 1.4 µT |
| BiSS-C | 10.3 W | 4.5 W | 80 °C (U65) | 1.7 µT |

All 36 settings are in `results.csv`. `circuit.cir` is the whole circuit for one setting and runs in ngspice. `viewer/` holds the data the 3D view loads.

## How they were solved

- **Circuit:** the full schematic, solved over time in [ngspice](https://ngspice.sourceforge.io).
- **Heat:** the heat of every part spreads through the real copper, vias and glass fibre, then leaves through the air.
- **Magnetic field:** the circuit's currents follow the real tracks. The return currents in the copper planes are solved too.
- **Electric field:** every piece of copper sits at its circuit voltage. The charge on it is solved, then the field around it.

Fields are RMS and leave out the steady part.

## What was assumed

- Still air at 25 °C, one card standing upright, nothing else nearby. A closed case runs hotter.
- Chip models are built from datasheet numbers, not maker models. The FPGA's 20 mA is an estimate.
- Encoders send all the time through a strong 5 V driver, over a short cable.
- Cables, the metal shells of the connectors and stray field from the coils are not included. Cables usually radiate the most, so this is no EMC test.

## How it was checked

- The field solvers match hand calculations for a straight track over a plane within 4 %.
- Heat out equals heat in within 0.1 %. In two settings solved on a grid twice as fine, the hottest part moved by 0.4 °C at most.
- Nothing has been measured on a real board yet.
