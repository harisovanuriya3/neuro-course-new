# Virtual-patient media batch

The M11/M15/M17/M20 scenarios each have a three-part animated summary. 
`patient-batch-r17.json` supplies original localized content and source captions. The 
visuals for published cases are original explanatory diagrams, not footage, 
measurements reconstructed from charts, or faces from the publication.
M11 and M15 numbers are explicitly hypothetical. Media never provides advice.

With Python 3, Pillow, DejaVu fonts, ffmpeg and eSpeak NG with the RU, EN and KK
voices, run for a module and language:

```sh
python scripts/media/render-patient-batch.py scripts/media/patient-batch-r17.json m11 ru public/media/patients
```

This generates a captioned MP4 plus its matching WebVTT file. Valid batch module
IDs are m11, m15, m17, m20; language codes are ru, en, kk. No music or external
speech service is used.

Use `--panel N` to build a self-contained excerpt with its own matched captions.
M11 uses panel 3; M15, M17 and M20 use panel 2. Each excerpt is gated by the
specific submitted decision for that stage, and deliberately omits later
findings. Full reviews remain available only after all six decisions.

To build a whole new pack with paired stage excerpts, include one medically
reviewed `excerptPanel` per case in the manifest and run:

```sh
python scripts/media/build-patient-pack.py scripts/media/patient-batch-r18.json public/media/patients
```
