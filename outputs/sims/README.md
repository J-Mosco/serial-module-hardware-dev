# Simulations

[Open them in 3D](https://j-mosco.github.io/serial-module-hardware-dev/#sim=heat&n=8&type=biss). You choose how many ports are in use and what is plugged in.

| All 8 ports | Hottest part | Hottest safe air | Noise |
|---|---|---|---|
| RS-485 | U65, 72 °C | 65 °C | 11 dB under the limit, at 906 MHz |
| SSI | R123, 60 °C | 67 °C | 13 dB under the limit, at 79 MHz |
| EnDat 2.2 | U65, 68 °C | 65 °C | 11 dB under the limit, at 886 MHz |
| BiSS-C | U65, 78 °C | 62 °C | 10 dB under the limit, at 937 MHz |

- **Hottest safe air:** the warmest the air around the card can be before the first part reaches its limit.
- **Noise:** the worst point between 30 MHz and 1 GHz, compared with the [FCC limit for home use](https://www.ecfr.gov/current/title-47/chapter-I/subchapter-A/part-15/subpart-B/section-15.109) at 3 m. The view goes up to 6 GHz, but with clocks up to 108 MHz the [law only asks for a test to 1 GHz](https://www.ecfr.gov/current/title-47/chapter-I/subchapter-A/part-15/subpart-A/section-15.33).

All 36 settings are in `results.csv`. `viewer/` holds the data the 3D view loads.

## How they were solved

- **Currents:** the full schematic runs in [ngspice](https://ngspice.sourceforge.io) for each setting. That gives the heat of every part and the current in every pin.
- **Heat:** spreads through the real copper, vias and glass fibre, then leaves through the air.
- **EMI:** the currents follow the real tracks, and the return currents in the copper planes are solved. Their waves are added up at 3 m in every direction. A part's color is its peak noise in the range you picked. The shells show the magnetic field around the board, one every 5 dB. Both count each frequency by how well it reaches 3 m.

## What was assumed

- One card standing upright in still 25 °C air, nothing else nearby. A closed case runs hotter.
- Chip models are built from datasheet numbers, not maker models. The FPGA's 20 mA is an estimate.
- Encoders send all the time through a strong 5 V driver, over a short cable.
- The 5 V supplies switch in 3 ns, an estimate. Ringing after each switch is left out, and it can add noise at high frequencies. The dip near 260 MHz comes from assuming perfectly straight edges, so expect a real board to fill it in.
- **Above 1 GHz is a rough guide.** Tracks are no longer short next to a wave there, and the solver leaves that out.
- **No cables, no case and no other boards.** Cables usually radiate the most, so this shows where noise starts. It does not show that the card passes an EMC test.
- Parts with no known temperature limit are held to 85 °C.

## How it was checked

- The EMI solver matches hand calculations for a straight track over a plane: within 3 % close by and 1 % at 3 m.
- Halving the circuit's time step moved the currents by less than 1 dB up to 1 GHz, and by about 3 dB above that.
- Heat out equals heat in within 0.1 %. On a grid twice as fine, the hottest part moved by 0.4 °C at most.
- Nothing has been measured on a real board yet.
