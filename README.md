# DFA Analyzer

<a href="README.md"><img src="docs/lang-tr-on.svg" alt="Türkçe" height="28"></a> <a href="README.en.md"><img src="docs/lang-en-off.svg" alt="English" height="28"></a>

İki deterministik sonlu otomatı (DFA) karşılaştıran bir web uygulaması. Ortak kabul
ettikleri bir kelime olup olmadığını ve aynı dili tanıyıp tanımadıklarını bulur, cevabını
**en kısa örnek kelimeyle** gösterir.

<img src="docs/ekran-goruntusu.png" width="560" alt="İki farklı otomat karşılaştırılmış, sonuç: tamamen eşdeğer">

## Ne yapar?

| Soru | Cevap |
| --- | --- |
| **Kesişim:** İkisinin de kabul ettiği bir kelime var mı? | Varsa en kısasını verir, yoksa kesişim boştur |
| **Eşdeğerlik:** İki otomat aynı dili mi tanıyor? | Tanımıyorsa en kısa karşı örneği verir |

- Otomatları etkileşimli graf olarak çizer.
- Algoritmanın her adımını açıklar.
- Eksik geçiş veya tanımsız durum içeren dosyayı, nedenini söyleyerek reddeder.

## Çalıştırma

[Node.js](https://nodejs.org) gerekir. Graf çizimi için internet bağlantısı da gerekir.

```bash
git clone https://github.com/NazliUnay/DFA-Analyzer.git
cd DFA-Analyzer
npm install
npm start
```

Tarayıcıda `http://localhost:3000/public/` açılır. Denemek için `data` klasöründen iki dosya
seçin: `sonu_a_biten.json` ile `sonu_a_biten_artı_bir_durumlu.json` farklı görünür ama
eşdeğerdir.

## Nasıl çalışır?

İki otomat aynı anda, aynı harflerle yürütülür. Bulundukları durum çifti **çarpım
otomatının** bir durumudur. Bu çiftler **genişlik öncelikli aramayla (BFS)** gezilir:

- **Kesişim:** İkisinin de kabul ettiği bir çift aranır.
- **Eşdeğerlik:** Birinin kabul edip diğerinin reddettiği bir çift aranır.

BFS kısa kelimelerden uzunlara doğru ilerlediği için bulunan ilk kelime en kısasıdır. Her
çift bir kez incelenir, bu yüzden arama her zaman biter.

## Dosya biçimi

```json
{
  "states": ["q0", "q1"],
  "alphabet": ["a", "b"],
  "start_state": "q0",
  "accept_states": ["q1"],
  "transitions": {
    "q0": { "a": "q1", "b": "q0" },
    "q1": { "a": "q1", "b": "q0" }
  }
}
```

Bu örnek, sonu `a` ile biten kelimeleri kabul eder.

## Testler

```bash
npm test
```

`data` klasöründeki 11 otomatın bütün ikilileri karşılaştırılır. Sonuçlar, uzunluğu en fazla
6 olan bütün kelimeler tek tek denenerek doğrulanır.

## Kullanılanlar

JavaScript (ES modülleri), [vis-network](https://github.com/visjs/vis-network), HTML, CSS, Node.js

Biçimsel Diller ve Otomata Teorisi dersi için geliştirildi.
