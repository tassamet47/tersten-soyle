// Tersten Söyle: günlük görevler, başarımlar, bilgi kartı albümü, istatistik, kayıt taşıma, erişilebilirlik. Site 'il' olayı gönderir, burası sayar.
import * as I from './ilerleme.js?v=2';
let birik = 0;
addEventListener('il', e => { const d = e.detail; for (const k in d) if (k === '_bit') { birik += d[k]; if (birik >= .99) { birik = 0; var bit = 1; } } else k[0] === '_' ? I.enc(k.slice(1), d[k]) : I.say(k, d[k]); if (bit) I.oyna(0); });
I.kur({ ad: 'tersten-soyle', sade: 1, kayit: [], font: "Rubik,system-ui,sans-serif", renk: {"z": "#221A2E", "k": "#2f2540", "dk": "#46395c", "y": "#F7EFE6", "s": "#bfb2cc", "v": "#FFD23F", "vy": "#17121F", "yr": "#FFD23F"}, para: { ad: '', ver() { } }, adi: { gorev: 'Görevler', hediye: 'Günün kartı' },
  sayac: {"tur": "{n} tur bitir", "uz": "{n} saniyelik bir taklit yap", "gun": "{n} ayrı gün gel"},
  ist: {"tur": "Biten tur", "uz": "En uzun taklit (saniye)"},
  gunluk: [["tur", 2], ["tur", 5], ["uz", 2], ["uz", 4], ["gun", 1]], haftalik: [["tur", 15], ["uz", 5], ["gun", 4]],
  basarim: [["tur", [3, 40, 200], "Ters Dil"], ["uz", [2, 5, 8], "Uzun Nefes"], ["gun", [3, 14, 40], "Yine Geldin"]],
  album: { ad: 'Ses Defteri', ton: 10, sayfa: [["Ters", [["Palindrom", "Tersten de aynı okunan söz: Anastas mum satsana."], ["Ey Edip", "Ey Edip Adana'da pide ye de tersten aynı okunur."], ["Ses palindromu", "Tersten aynı okunan söz, tersten aynı duyulmaz."]]], ["Ses", [["Patlamalı sesler", "P, t, k tersten çalınınca hece sonuna kayar."], ["Kendi sesin", "Kemikten de duyduğun için kayıtta sana farklı gelir."], ["Yankı", "Ters yankı sesin önünden gelir, filmlerde sık kullanılır."]]], ["Kayıt", [["Fonograf", "Edison'un 1877'de sesi kaydedip çalan makinesi."], ["Kaset", "Sesi manyetik bantta saklar."], ["Ters bant", "Müzisyenler bandı ters takarak yeni sesler buldu."]]]] } });
