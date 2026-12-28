# Localized preface recordings

The two previous r69 audio streams both mention the respiratory system; the source
video files are retained for archival purposes and are no longer loaded in the
neurophysiology avatar widgets. The author portrait is reused as a still image
in the new preface videos. These videos are clearly labelled synthetic narration,
not the author's recording and not a lip-sync video.

The source text is the heading and two paragraphs of each locale in
`content/preface.ts`. The MP3 provides the same preface independently of
installed browser voices. Five source sentences per locale were synthesized
separately using Piper; their sample counts were used to time five captions in
each video. The corresponding sentence in each translation uses the time bounds
of the selected spoken language. Video variants reuse the existing author
portrait; they add no music.

## Source and voice credits

- English: [Piper ljspeech-medium](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ljspeech/medium/MODEL_CARD), trained on the public-domain LJ Speech dataset.
- Russian: [Piper denis-medium](https://huggingface.co/rhasspy/piper-voices/blob/main/ru/ru_RU/denis/medium/MODEL_CARD), CC0 dataset and base model.
- Kazakh: [Piper issai-high](https://huggingface.co/rhasspy/piper-voices/blob/main/kk/kk_KZ/issai/high/MODEL_CARD); voice dataset from the [Institute of Smart Systems and AI, Nazarbayev University](https://github.com/IS2AI/Kazakh_TTS), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Speaker 0, synthetic adaptation of written preface; no endorsement is implied.

For lesson text (rather than this fixed preface), read-aloud still uses a
matching installed browser voice. A missing voice never triggers a different-language fallback.
Teacher-supplied clips with unverified/unavailable subtitles retain their
clearly labelled editorial summaries; those summaries are not caption tracks.
