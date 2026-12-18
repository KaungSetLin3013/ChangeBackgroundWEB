/* ==========================================================
   Typing game word data  (edit / add words here)

   One word per line (or separate with ';').
   hiragana / katakana :  word|romaji|scene|emoji
   kanji               :  word|reading(kana)|romaji|scene|emoji

   romaji : type it the way you would on a Japanese keyboard.
            "-" means ー   (ko-hi- = コーヒー)
            use "/" for extra spellings  (honoo/honou)
            shi/si, chi/ti, tsu/tu, fu/hu, ji/zi, sha/sya ... and
            "nn" for ん are accepted automatically.
   scene  : optional. r=rose g=green b=water o=fire w=snow k=night
            (empty = any scene). Scene words appear more often.
   emoji  : optional. The picture that falls with the word (its meaning).
            Leave it out and the scene's particle shape is used instead.

   Levels are approximate JLPT N-levels (JLPT has no official list).
   ========================================================== */
window.TYPING_WORDS = {

  hiragana: {
    N5: `
ばら|bara|r|🌹
はな|hana|r|🌸
あい|ai|r|❤️
ひめ|hime|r|👸
さくら|sakura|r|🌸
うみ|umi|b|🌊
みず|mizu|b|💧
さかな|sakana|b|🐟
かわ|kawa|b|🏞️
ふね|fune|b|⛵
あめ|ame|b|🌧️
ひ|hi|o|🔥
ゆき|yuki|w|❄️
ふゆ|fuyu|w|⛄
さむい|samui|w|🥶
よる|yoru|k|🌙
ほし|hoshi|k|⭐
つき|tsuki|k|🌕
そら|sora|k|🌤️
ねこ|neko|k|🐱
もり|mori|g|🌲
き|ki|g|🌳
くさ|kusa|g|🌿
やま|yama|g|⛰️
いぬ|inu||🐶
ほん|hon||📖
くるま|kuruma||🚗
ともだち|tomodachi||🧑‍🤝‍🧑
みせ|mise||🏪
ごはん|gohan||🍚
`,
    N4: `
ひばな|hibana|o|✨
ほのお|honoo/honou|o|🔥
あつい|atsui|o|🥵
たきび|takibi|o|🏕️
ゆきだるま|yukidaruma|w|⛄
つらら|tsurara|w|🧊
こたつ|kotatsu|w|🛋️
おやすみ|oyasumi|k|😴
ふくろう|fukurou|k|🦉
ゆめ|yume|k|💭
くらげ|kurage|b
なみ|nami|b|🌊
にじ|niji|b|🌈
はっぱ|happa|g|🍃
たね|tane|g|🌱
はたけ|hatake|g|🌾
かえる|kaeru|g|🐸
おちば|ochiba|g|🍂
きのこ|kinoko|g|🍄
あさがお|asagao|g|🌺
りぼん|ribon|r|🎀
うさぎ|usagi|r|🐰
かみなり|kaminari||⚡
うれしい|ureshii||😊
たのしい|tanoshii||😆
きれい|kirei||✨
`,
    N3: `
おおかみ|ookami|k|🐺
あまのがわ|amanogawa|k|🌌
おおぞら|oozora|k|☁️
ながれぼし|nagareboshi|k|🌠
たなばた|tanabata|k|🎋
ほたる|hotaru|g|✨
ちょうちょう|chouchou|g|🦋
たんぽぽ|tanpopo|g|🌼
すずめ|suzume|g|🐦
ひまわり|himawari|o|🌻
かげろう|kagerou|o|♨️
かたつむり|katatsumuri|b|🐌
しゃぼんだま|shabondama|b|🧼
ふうりん|fuurin|b|🎐
ゆきうさぎ|yukiusagi|w|🐇
こがらし|kogarashi|w|💨
さくらもち|sakuramochi|r|🍡
くつした|kutsushita||🧦
おんがく|ongaku||🎵
ひこうき|hikouki||✈️
ふうせん|fuusen||🎈
こいぬ|koinu||🐕
`,
    N2: `
きらめき|kirameki|k|✨
ほほえみ|hohoemi|r|😊
うつくしい|utsukushii|r|🌺
うるわしい|uruwashii|r|💐
せせらぎ|seseragi|b|🏞️
にわかあめ|niwakaame|b|☔
まぶしい|mabushii|o|🌞
ぬくもり|nukumori|o|🧣
ゆうやけ|yuuyake|o|🌇
しずけさ|shizukesa|w|🤫
ふぶき|fubuki|w|🌨️
ささやき|sasayaki|
とまどい|tomadoi||😵
なつかしい|natsukashii||🕰️
はかない|hakanai|
おだやか|odayaka||🍵
やさしい|yasashii||🤗
ひそやか|hisoyaka|
こころざし|kokorozashi||🎯
ほろにがい|horonigai||☕
`,
    N1: `
まどろみ|madoromi|k|😪
おぼろづき|oborozuki|k|🌛
たそがれ|tasogare|k|🌆
かげぼうし|kageboushi|k|👤
こもれび|komorebi|g|🌿
ゆらめき|yurameki|o|🕯️
ゆうやけぞら|yuuyakezora|o
こがねいろ|koganeiro|o|💛
さざなみ|sazanami|b|🌊
しとしと|shitoshito|b|🌧️
はなふぶき|hanafubuki|r|🌸
ゆきどけみず|yukidokemizu|w|💧
ものがたり|monogatari||📚
ためらい|tamerai||🤔
なだらか|nadaraka|
せつない|setsunai||💔
うつろい|utsuroi||🍂
つかのま|tsukanoma||⏳
あけぼの|akebono||🌅
ひかりのつぶ|hikarinotsubu||✨
ものぐさ|monogusa|
ほのかに|honokani|
`
  },

  katakana: {
    N5: `
ハート|ha-to|r|❤️
ピンク|pinku|r|💗
スカート|suka-to|r|👗
アイス|aisu|w|🍦
スキー|suki-|w|⛷️
ネコ|neko|k|🐱
テレビ|terebi||📺
コーヒー|ko-hi-||☕
ケーキ|ke-ki||🍰
バス|basu||🚌
ホテル|hoteru||🏨
カメラ|kamera||📷
ピアノ|piano||🎹
ラジオ|rajio||📻
ノート|no-to||📓
ペン|pen||🖊️
ドア|doa||🚪
ギター|gita-||🎸
テスト|tesuto||📝
メニュー|menyu-||📋
タクシー|takushi-||🚕
シャツ|shatsu||👕
パン|pan||🍞
ビール|bi-ru||🍺
トイレ|toire||🚽
`,
    N4: `
ローズ|ro-zu|r|🌹
リボン|ribon|r|🎀
フラワー|furawa-|r|💐
リーフ|ri-fu|g|🍃
ガーデン|ga-den|g|🌷
サラダ|sarada|g|🥗
ベンチ|benchi|g|🪑
ビーチ|bi-chi|b|🏖️
バブル|baburu|b|🧼
プール|pu-ru|b|🏊
ストーブ|suto-bu|o|♨️
ファイヤー|faiya-|o|🔥
キャンプ|kyanpu|o|⛺
マッチ|matchi|o|🔥
ランプ|ranpu|o|💡
スノー|suno-|w|❄️
ペンギン|pengin|w|🐧
コート|ko-to|w|🧥
マフラー|mafura-|w|🧣
ロケット|roketto|k|🚀
ムーン|mu-n|k|🌙
スター|suta-|k|⭐
カレンダー|karenda-||📅
ミルク|miruku||🥛
`,
    N3: `
ロマンチック|romanchikku|r|💕
バレンタイン|barentain|r|💝
ブーケ|bu-ke|r|💐
ストロベリー|sutoroberi-|r|🍓
ハーブ|ha-bu|g|🌿
ジャングル|janguru|g|🌴
クローバー|kuro-ba-|g|🍀
フォレスト|foresuto|g|🌲
ドルフィン|dorufin|b|🐬
サーフィン|sa-fin|b|🏄
マリン|marin|b|⚓
サンゴ|sango|b|🐠
キャンドル|kyandoru|o|🕯️
ランタン|rantan|o|🏮
ヒーター|hi-ta-|o|♨️
スノーマン|suno-man|w|⛄
ブリザード|buriza-do|w|🌨️
オーロラ|o-rora|w|🌌
アイスクリーム|aisukuri-mu|w|🍨
イルミネーション|irumine-shon|w|🎄
ギャラクシー|gyarakushi-|k|🌌
コメット|kometto|k|☄️
ムーンライト|mu-nraito|k|🌕
`,
    N2: `
ロマンス|romansu|r|💘
エレガント|ereganto|r|💃
ルビー|rubi-|r|💎
エメラルド|emerarudo|g|💚
オアシス|oashisu|g|🏝️
サファイア|safaia|b|💎
アクアリウム|akuariumu|b
エネルギー|enerugi-|o|⚡
ミステリアス|misuteriasu|k|🕵️
シルエット|shiruetto|k|🌃
プラネタリウム|puranetariumu|k|🔭
インスピレーション|insupire-shon||💡
イマジネーション|imajine-shon||💭
コミュニケーション|komyunike-shon||💬
ファンタジー|fantaji-||🧚
グラデーション|gurade-shon||🎨
カーニバル|ka-nibaru||🎭
リズム|rizumu||🥁
スペクトル|supekutoru||🌈
シンフォニー|shinfoni-||🎻
パノラマ|panorama||🏞️
カリスマ|karisuma||👑
`,
    N1: `
クリスタル|kurisutaru|w|🔮
パラドックス|paradokkusu||♾️
アンビバレント|anbibarento||⚖️
ミニマリズム|minimarizumu|
ヒューマニズム|hyu-manizumu||🤝
ジレンマ|jirenma||🔀
ユートピア|yu-topia||🏝️
ファンダメンタル|fandamentaru||🧱
カタルシス|katarushisu||😭
コンセンサス|konsensasu||🤝
パラダイム|paradaimu||🔄
エスプレッソ|esupuresso||☕
ルネサンス|runesansu||🎨
メタモルフォーゼ|metamorufo-ze||🦋
ブルジョワ|burujowa||💰
ラビリンス|rabirinsu||🧩
ミレニアム|mireniamu||🎆
ハーモニー|ha-moni-||🎶
アウトソーシング|autoso-shingu||📤
バイオリン|baiorin||🎻
ノスタルジア|nosutarujia||📼
シンクロ|shinkuro||🔁
`
  },

  kanji: {
    N5: `
花|はな|hana|r|🌸
雨|あめ|ame|b|🌧️
川|かわ|kawa|b|🏞️
魚|さかな|sakana|b|🐟
水|みず|mizu|b|💧
火|ひ|hi|o|🔥
山|やま|yama|g|⛰️
木|き|ki|g|🌳
月|つき|tsuki|k|🌕
猫|ねこ|neko|k|🐱
犬|いぬ|inu||🐶
本|ほん|hon||📖
日本|にほん|nihon||🗾
学校|がっこう|gakkou||🏫
先生|せんせい|sensei||👩‍🏫
時間|じかん|jikan||⏰
今日|きょう|kyou||📅
友達|ともだち|tomodachi||🧑‍🤝‍🧑
電車|でんしゃ|densha||🚃
大きい|おおきい|ookii||🐘
小さい|ちいさい|chiisai||🐜
食べる|たべる|taberu||🍽️
飲む|のむ|nomu||🥤
見る|みる|miru||👀
`,
    N4: `
春|はる|haru|r|🌸
赤い|あかい|akai|r|🍎
夏|なつ|natsu|o|🍉
暑い|あつい|atsui|o|🥵
太陽|たいよう|taiyou|o|☀️
秋|あき|aki|g|🍁
森|もり|mori|g|🌲
林|はやし|hayashi|g
公園|こうえん|kouen|g|🎠
野菜|やさい|yasai|g|🥕
海|うみ|umi|b|🌊
冬|ふゆ|fuyu|w|⛄
雪|ゆき|yuki|w|❄️
雲|くも|kumo|w|☁️
白い|しろい|shiroi|w|🤍
寒い|さむい|samui|w|🥶
空|そら|sora|k|🌤️
黒い|くろい|kuroi|k|🖤
風|かぜ|kaze||💨
映画|えいが|eiga||🎬
音楽|おんがく|ongaku||🎵
病院|びょういん|byouin||🏥
自転車|じてんしゃ|jitensha||🚲
旅行|りょこう|ryokou||🧳
料理|りょうり|ryouri||🍳
部屋|へや|heya||🛏️
家族|かぞく|kazoku||👨‍👩‍👧
動物|どうぶつ|doubutsu||🐾
`,
    N3: `
笑顔|えがお|egao|r|😄
桜|さくら|sakura|r|🌸
緑|みどり|midori|g|🥬
自然|しぜん|shizen|g|🌿
湖|みずうみ|mizuumi|b|🏞️
港|みなと|minato|b|⚓
波|なみ|nami|b|🌊
光|ひかり|hikari|o|💡
夕方|ゆうがた|yuugata|o|🌇
氷|こおり|koori|w|🧊
星|ほし|hoshi|k|⭐
夢|ゆめ|yume|k|💭
影|かげ|kage|k|🌑
嵐|あらし|arashi||🌪️
景色|けしき|keshiki||🏔️
経験|けいけん|keiken|
練習|れんしゅう|renshuu||✏️
約束|やくそく|yakusoku||🤞
季節|きせつ|kisetsu||🍂
準備|じゅんび|junbi||🧰
結果|けっか|kekka||📊
努力|どりょく|doryoku||💪
`,
    N2: `
憧れ|あこがれ|akogare|r|🌟
蛍|ほたる|hotaru|g|✨
環境|かんきょう|kankyou|g|🌍
揺れる|ゆれる|yureru|b
眩しい|まぶしい|mabushii|o|🌞
焚火|たきび|takibi|o|🏕️
吹雪|ふぶき|fubuki|w|🌨️
静寂|せいじゃく|seijaku|w
輝く|かがやく|kagayaku|k|🌟
稲妻|いなずま|inazuma||⚡
景気|けいき|keiki||📈
傾向|けいこう|keikou|
貴重|きちょう|kichou|
維持|いじ|iji|
解決|かいけつ|kaiketsu||🔑
技術|ぎじゅつ|gijutsu||🛠️
伝統|でんとう|dentou||🏯
興味|きょうみ|kyoumi||🧐
儚い|はかない|hakanai|
響く|ひびく|hibiku||🔔
`,
    N1: `
彼岸花|ひがんばな|higanbana|r|🌺
木漏れ日|こもれび|komorebi|g|🌿
紅葉|もみじ|momiji|g|🍁
漣|さざなみ|sazanami|b|🌊
泡沫|うたかた|utakata|b|🧼
蜃気楼|しんきろう|shinkirou|o|🏜️
陽炎|かげろう|kagerou|o|♨️
篝火|かがりび|kagaribi|o|🔥
氷柱|つらら|tsurara|w|🧊
黄昏|たそがれ|tasogare|k|🌆
朧月|おぼろづき|oborozuki|k|🌛
銀河|ぎんが|ginga|k|🌌
流星|りゅうせい|ryuusei|k|🌠
暁|あかつき|akatsuki|k|🌄
憂鬱|ゆううつ|yuuutsu||☁️
躊躇|ちゅうちょ|chuucho||🤨
曖昧|あいまい|aimai||🌫️
刹那|せつな|setsuna|
幻想|げんそう|gensou||🦄
矛盾|むじゅん|mujun||⚔️
逡巡|しゅんじゅん|shunjun||🚶
曙|あけぼの|akebono||🌅
`
  }
};
