# The sources of the typefaces

`museum fonts:subset` cuts the web files in `site/fonts/text/` from the files in this folder, as `site/fonts/sources.json` lists them. Every
typeface stands under the SIL Open Font License 1.1, and its licence stands beside it.

- Cardo, Work Sans, IBM Plex Sans Arabic and Aref Ruqaa come from the packages of Fontsource, which give a typeface in one file for each
  range of letters. `tools/join-fonts.py` joined the ranges of one weight again.
- Noto Sans Palmyrene is the full file of the Noto project.
