# threads-hooks-zh-tw：Threads 開場公式 34 種（台灣繁中）

「上個月叫貨沒算好效期，一整箱原料放到過期，三萬五直接倒進廚餘桶。」這種第一行有事件、有金額，「大家好，今天想跟大家分享」兩樣都沒有。這個 repo 整理了 34 種第一行的寫法，其中 30 種附公式、什麼時候用、最常踩的地雷，還有業務員、小店老闆、上班族三種口氣的例句，另外 4 種標「不建議」，只列原因和英文原公式。

其中 26 種改寫自英文開源專案 [instagram-agent-skill](https://github.com/Jakeschincariol/instagram-agent-skill) 的 26 種 Reels 開頭寫法，改成台灣 Threads 的文字貼文用得上的樣子。另外 8 種是台灣網友常見、英文版沒有的寫法，由我們補上。

## 先講清楚

- 例句裡的金額、天數、比例、成果都是示範，**數字請換成你自己的真數字**。照抄示範數字發出去，就是不實的內容。
- 公式只管第一行。第一行把人留下來，後面的內容有沒有料還是要靠你自己。這裡沒有任何流量或追蹤數的承諾。
- 保險、房仲、投資這類受規範的行業，部分公式另外寫了「注意」。沒寫「注意」不代表可以直接發，貼文只要在招攬或介紹商品、物件，就可能算廣告，要照法規和公司規定檢查。
- 房仲看[不動產經紀業管理條例](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0060066)第 21、22 條：先簽委託才能刊登廣告，內容要和事實相符並註明經紀業名稱，廣告稿要由經紀人簽章。
- 保險業務員看[保險業務員管理規則](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0390016)第 16 條：招攬用的文宣和廣告要標明所屬公司名稱，內容要先經公司核可同意。

## 給誰用

- 在 Threads 經營個人帳號或小店帳號，每次卡在第一行要怎麼寫的人。
- 想讓自己的 AI 助手寫出比較像人寫的第一行的人。

## 怎麼用

1. 自己看：打開 [HOOKS.md](HOOKS.md)，挑一種公式，把〔〕裡的東西換成你自己的事。
2. 給 AI 用：把 [hooks.json](hooks.json) 整個丟給你常用的 AI，跟它說「照這份的公式幫我寫三個開頭，數字用我給你的」，再把你的真實經驗和數字貼給它。寫完用 [AI-TONE-WORDS.md](AI-TONE-WORDS.md) 掃一次 AI 腔。
3. 不知道哪裡寫壞了：對照 [WEAK-OPENERS.md](WEAK-OPENERS.md) 的 45 句弱開頭，看你的第一行是不是其中一種。

## 檔案

| 檔案 | 內容 |
|---|---|
| HOOKS.md | 34 種公式全文，給人看 |
| hooks.json | 同一份內容，給程式和 AI 讀 |
| WEAK-OPENERS.md | 不要放在第一行的 45 句，附原因 |
| AI-TONE-WORDS.md | 台灣繁中 AI 腔詞庫與換法 |
| scripts/build.mjs | 由 hooks.json 產生 HOOKS.md |
| scripts/check.mjs | 檢查兩份內容一致，並掃用字規則 |

## 每種公式的格式

有公式的 30 種都有這幾欄，「注意事項」和「相近的公式」有需要才寫（hooks.json 的欄位名在括號裡）：

- 狀態（status）：建議、小心用、不建議三種。
- 改寫自（source）：原專案的第幾種與英文名稱，台灣原生的寫「本專案新增」。
- 公式（formula）：〔〕裡是要換成你自己內容的地方。
- 適用情境（when）、最常見的地雷（trap）、注意事項（notes）。
- 例句（examples）：業務員（保險／房仲）、小店老闆、上班族各一句。
- 相近的公式（related）：機制很像的幾種，挑的時候可以一起看。

## 34 種目錄

<!-- TOC:START -->
| 編號 | 名稱 | 狀態 | 來源 |
|---|---|---|---|
| 1 | 花錢買教訓 | 建議 | 原專案第 1 種 Cost Confession |
| 2 | 直接叫人別做 | 建議 | 原專案第 2 種 Negative Command |
| 3 | 沒人說的大實話 | 建議 | 原專案第 3 種 Nobody Tells You |
| 4 | 花小錢換掉貴的 | 建議 | 原專案第 4 種 The Replacement |
| 5 | 時間大幅縮短 | 建議 | 原專案第 5 種 Time Collapse |
| 6 | 實測交出真數字 | 建議 | 原專案第 6 種 The Receipt |
| 7 | 點破盲點不怪你 | 建議 | 原專案第 7 種 Wrong Way, Right Way |
| 8 | 行內人講實用細節 | 建議 | 原專案第 8 種 Insider Leak |
| 9 | 範本直接抄去用 | 建議 | 原專案第 9 種 The Steal |
| 10 | 符合條件先看這 | 建議 | 原專案第 10 種 If This, Then Watch |
| 11 | 條列點名最關鍵 | 建議 | 原專案第 11 種 Numbered With A Favourite |
| 12 | 先唸出你的猶豫 | 建議 | 原專案第 12 種 The Objection |
| 13 | 前後對比畫面切 | 不建議 | 原專案第 13 種 Before And After, On Screen |
| 14 | 直接點名這一群 | 建議 | 原專案第 14 種 The Callout |
| 15 | 連敗後的轉折點 | 建議 | 原專案第 15 種 The Flop Record |
| 16 | 原句搬出常見問 | 建議 | 原專案第 16 種 The Verbatim Question |
| 17 | 兩個方案直球比 | 建議 | 原專案第 17 種 Head To Head |
| 18 | 冷開場直接示範 | 不建議 | 原專案第 18 種 Cold Open Demo |
| 19 | 期限前先做這事 | 建議 | 原專案第 19 種 The Deadline |
| 20 | 先幫你卸掉包袱 | 建議 | 原專案第 20 種 Permission |
| 21 | 直接切進高潮場 | 建議 | 原專案第 21 種 Mid-Sentence Start |
| 22 | 老話反過來講 | 建議 | 原專案第 22 種 Contrarian Flip |
| 23 | 冷知識數據開場 | 建議 | 原專案第 23 種 The Statistic |
| 24 | 新品開箱直亮牌 | 不建議 | 原專案第 24 種 The Reveal |
| 25 | 借別人的真案例 | 小心用 | 原專案第 25 種 Someone Else's Result |
| 26 | 最高級斷言開場 | 不建議 | 原專案第 26 種 The Superlative |
| tw-1 | 認真發問討意見 | 建議 | 本專案新增 |
| tw-2 | 剛發生的現場文 | 建議 | 本專案新增 |
| tw-3 | 勸世先拉住大家 | 小心用 | 本專案新增 |
| tw-4 | 對話劇本直接演 | 小心用 | 本專案新增 |
| tw-5 | 先自嘲拉近距離 | 建議 | 本專案新增 |
| tw-6 | 逆風先打預防針 | 小心用 | 本專案新增 |
| tw-7 | 單句重擊留空白 | 建議 | 本專案新增 |
| tw-8 | 幫你踩雷講結論 | 建議 | 本專案新增 |
<!-- TOC:END -->

## 標「不建議」的 4 種

第 13、18、24、26 種沒有給中文公式與例句。前三種在原專案靠的是影片畫面（前後對比、邊做邊示範、新品亮相），只有文字時很難撐住，貼文有附照片或影片時可以參考原專案的英文公式。第 26 種「最快、唯一、最好」的最高級說法，在台灣 Threads 很像課程廣告，用在保險、房貸、投資類內容還可能踩到廣告不實的線。

標「小心用」的 4 種（第 25 種、tw-3、tw-4、tw-6）可以用，但保險、房仲帳號容易寫成效益保證、嚇人或嗆人，每種都附了要注意的地方。

## 和原專案的差別

- 原專案是 Instagram Reels 的開頭，每種有說出口的那句和螢幕上的字兩個版本。Threads 是文字貼文，這裡只留一句，原專案的螢幕字（on_screen）與自動分類用的正規表示式（match）沒有搬過來。
- 原專案的 6 條總規則，這裡留下和文字貼文有關的 4 條，寫在 HOOKS.md 最前面。
- 第 8 種的寫法有調整，從「我們從來不說出口的事」改成「行外人不知道的實用細節」，避免暗示同業隱瞞。第 14 種照原意，另外提醒不要加壓迫句。

## 來源與授權

- 第 1 到 26 種改寫自 [Jakeschincariol/instagram-agent-skill](https://github.com/Jakeschincariol/instagram-agent-skill) 的 `skills/ig-reel/hooks.json`，原專案以 MIT 授權釋出，版權聲明為「Copyright (c) 2026 Jake Schincariol」，全文保留在本 repo 的 [LICENSE](LICENSE)。每一種對應原專案的哪一種，寫在 hooks.json 的 `source` 欄與 HOOKS.md 每種的「改寫自」。
- tw-1 到 tw-8 這 8 種、WEAK-OPENERS.md、AI-TONE-WORDS.md 是本專案加的。
- 本專案同樣以 MIT 授權釋出，由 [Ultra Lab](https://ultralab.tw) 整理。

## 改內容

公式只改 hooks.json，再跑：

```
node scripts/build.mjs
node scripts/check.mjs
```

check.mjs 會檢查 HOOKS.md 和 hooks.json 逐欄一致、原專案的 26 種剛好各對應一次，並掃過所有文件有沒有敬稱、破折號、分號、簡體字、大陸用語、效果承諾的字眼。
