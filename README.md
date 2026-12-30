# 5G-RAN — Browser 5G NR WebAssembly Lab

Live interactive 5G NR simulator running 100% client-side in WebAssembly (SIMD128 + `SharedArrayBuffer`):

- **Live page:** [https://kavierim.github.io/5G-RAN/](https://kavierim.github.io/5G-RAN/)
- **Author site:** [https://kavierim.github.io/](https://kavierim.github.io/)

## Modes

- **L1 · PHY:** Downlink (`PDSCH`) and Uplink (`PUSCH`) 5G NR physical layer with WebGL2 Constellation, OFDM Power Spectrum, Channel Frequency Response, and BLER/BER vs SNR sweep across AWGN and 3GPP TDL-A/B/C channels.
- **L2 · MAC/PHY:** Real-time `gNB + UE` (`--phy-test`) over an in-browser `SharedArrayBuffer` RFSimulator with live `7.2x FH` (`RU ↔ DU`) DL/UL Spectra, Waterfalls, and Constellations.
- **L3 · 5G SA:** Dual-UE 5G Standalone (`UE1` + `UE2`) + `gNB` + in-browser Mini-5GC (`AMF/AUSF/SMF/UPF/DN`), per-UE 3GPP TDL channels, live block diagram, and independent per-UE UL/DL UDP streams.

## License

This repository distributes compiled WebAssembly binaries derived from **OpenAirInterface™ 5G NR** software under the **Collaborative Standards Software License v1.0 (CSSL)** — a modified Apache 2.0 license. See [`LICENSE-CSSL.txt`](LICENSE-CSSL.txt) for the full license text (also accessible via the **About** button in the web UI).
