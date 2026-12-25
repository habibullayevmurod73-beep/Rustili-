# Diktor yozuvlarini qayta yaratish

Matnlar oʻzgarsa: `dump.js` va `extra.js` (kerakli gaplar roʻyxati) → `gen.py 0|1|2` (uchta parallel jarayon, har gap WAV) → `pack.py` (video paketlari) va `words.py` (🔊 tugmalari) → `asr.py ru|uz N` (nutqni tanib tekshirish). Soʻng `diktor.js` dagi `VA.v` va `sw.js` dagi `AUDIO` nomini oshiring.

Skriptlardagi yoʻllar vaqtinchalik ish papkasiga moslangan. Modellar (repoga kirmaydi): `https://models.silero.ai/models/tts/ru/v5_6_ru.pt`, `v5_cis_base_nostress.pt` (`cis.pt` nomi bilan). Python: torch, numpy, soundfile, num2words, faster-whisper.
