# Fonts

Each folder holds a font file and its license. The fonts keep their own licenses;
the Luna UI template license does not change them.

| Font | Used for | File | License | Source |
|---|---|---|---|---|
| Inter | body text (weights 400, 500) | `inter/Inter-Regular.woff2`, `inter/Inter-Medium.woff2` | SIL Open Font License 1.1 (`inter/OFL.txt`) | [rsms/inter](https://github.com/rsms/inter) 4.1, unmodified |
| Inter Display | headings (weights 300, 400, 500) | `inter-display/InterDisplay-*.woff2` | SIL Open Font License 1.1 (`inter-display/OFL.txt`) | [rsms/inter](https://github.com/rsms/inter) 4.1, unmodified |
| Trispace | tags (weight 400) | `trispace/Trispace-Regular.woff2` | SIL Open Font License 1.1 (`trispace/OFL.txt`) | [google/fonts](https://github.com/google/fonts/tree/main/ofl/trispace), the Regular instance (weight 400, width 100) of the variable font, saved as WOFF2 |
| Hooskai Chamfered Square | the "Atmos" wordmark | `hooskai/HooskaiChamferedSquare-Regular.woff2` | SIL Open Font License 1.1 with Reserved Font Name "Hooskai Chamfered Square" (`hooskai/OFL.txt`) | [SiberiaHusky/Hooskai-Chamfered-Square](https://github.com/SiberiaHusky/Hooskai-Chamfered-Square) 1.1, unmodified |

Hooskai Chamfered Square has a Reserved Font Name: use the file as it is. A changed version of the font
may not be called "Hooskai Chamfered Square".

Fonts are connected in `src/app/layout.tsx` and mapped to `font-sans`, `font-display`, `font-tag`
and `font-logo` in `src/styles/tokens.css`.
