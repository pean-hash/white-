export type ArticleCategory =
  | '風土品種'
  | '餐桌料理'
  | '飲食文化'
  | '採買保存';

export interface MarginNote {
  id: string;
  label: string;
  text: string;
}

export interface Article {
  id: string;
  slug: string;
  issueCode: string;
  title: string;
  subtitle: string;
  category: ArticleCategory;
  date: string;
  readTime: string;
  author: string;
  location: string;
  image: string;
  imageCaption: string;
  excerpt: string;
  pullQuote: string;
  paragraphs: string[];
  marginNotes: MarginNote[];
  footnotes: string[];
}

export interface RadishVariety {
  id: string;
  accession: string;
  name: string;
  scientificName: string;
  alias: string;
  origin: string;
  season: string;
  soilType: string;
  lengthCm: string;
  weightG: string;
  sweetness: number; // 1-10
  crispness: number; // 1-10
  pungency: number; // 1-10
  summary: string;
  culinaryPairings: string[];
  botanicalNote: string;
}

export interface RecipeIngredient {
  name: string;
  amount: number;
  unit: string;
  note?: string;
}

export interface CulinaryGuide {
  id: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  prepTime: string;
  cookTime: string;
  baseServingsLabel: string;
  recommendedVariety: string;
  image: string;
  description: string;
  ingredients: RecipeIngredient[];
  steps: string[];
}

export const HERO_IMAGE = '/src/assets/images/hero_daikon_harvest_1795754876764.jpg';
export const ATLAS_IMAGE = '/src/assets/images/atlas_radish_varieties_1795754878970.jpg';

export const ARTICLES: Article[] = [
  {
    id: 'winter-daikon-soul',
    slug: 'winter-daikon-soul',
    issueCode: 'VOL. 04 · 冬季號封面專題',
    title: '冬日白玉：從深耕泥土到高湯裡的溫柔轉身',
    subtitle: '為何立冬之後的蘿蔔特別清甜？談霜降糖化作用與慢火透心的滋味結構',
    category: '風土品種',
    date: '2026年11月24日',
    readTime: '6 分鐘閱讀',
    author: '林書禾',
    location: '高雄美濃 · 砂質壤土田區',
    image: HERO_IMAGE,
    imageCaption: '圖 1 — 霜降清晨剛拔起的白玉蘿蔔，葉柄飽滿挺立，根部帶著微濕的冬日黑土。',
    excerpt:
      '每年十一月東北季風南下，砂質田裡的白玉蘿蔔才真正進入賞味期。當氣溫降至攝氏十五度以下，植物為了抵禦寒氣而將澱粉轉化為可溶性糖分，造就了一年之中最溫潤的清甜質地。',
    pullQuote:
      '「好蘿蔔不必繁複調味，只要一口慢火清湯，便能嘗出整座平原一整個冬天的雨水與日照。」',
    paragraphs: [
      '在台灣的冬季蔬菜譜系裡，沒有任何一種作物能像白蘿蔔一樣，同時跨越清寒農村的醬缸與當代料理人的高湯鍋。民間常說「冬吃蘿蔔夏吃薑」，這句老話背後其實藏著精準的植物生理學。隨著秋末日夜溫差拉大，蘿蔔為了防止根部細胞在低溫下結凍受損，會主動將體內儲存的澱粉水解為葡萄糖與蔗糖，使細胞液濃度提高。這也是為什麼同一塊田裡十月採收的早生蘿蔔往往帶著淡淡生澀，而十二月霜降過後拔起的果實卻清甜多汁。',
      '走進美濃或雲林的砂質沖積平原，鬆軟透氣的土壤決定了蘿蔔的身段。若土質過於黏重或礫石過多，主根在向下生長遇到阻力時便會產生分岔，俗稱「長腳」；唯有深耕翻鬆的砂質壤土，才能孕育出表皮細白光滑、筆直如玉柱的根莖。農人在清晨露水未乾時手握葉柄基部輕旋拔起，泥土自然抖落，那瞬間散發出的清新草本氣息，是十字花科植物特有的生命張力。',
      '然而一根蘿蔔並非從頭到尾都是同一種性格。植物學家與老練的廚師都知道，靠近葉柄的三分之一「上段」日照充足、維管束緊緻，糖分最高而辛辣物質最少，最適合切絲生食、磨成蘿蔔泥佐烤魚，或快炒保留脆度；「中段」粗細均勻、纖維細密，糖與辣達到微妙平衡，是關東煮厚切與紅燒燉煮的首選；至於漸細的「尾段」，由於直接深入土壤吸收養分並防禦地下害蟲，異硫氰酸鹽含量最高，辛辣感鮮明，切碎醃漬成韓式泡菜或加入味噌湯提味，反而最能展現性格。',
      '當我們將中段蘿蔔切出兩公分半的厚圓塊，削去外層較韌的皮下維管束（「面取」修邊以免滾煮碰撞崩角），放入冷水與昆布一同升溫，時間便開始施展魔法。在攝氏七十至八十五度之間，果膠質慢慢軟化卻不至於糊爛，細胞間隙排出的空氣讓透明高湯滲入每一個微孔。等到筷子能夠毫無阻力地輕輕穿過中心，原本雪白的實心肉塊已化作半透明的琥珀色玉石，咬下時先是溫熱的柴魚昆布鮮味，隨後才湧現蘿蔔本身清冽回甘的尾韻。'
    ],
    marginNotes: [
      {
        id: 'mn-1',
        label: '植物學註記',
        text: '白蘿蔔屬於十字花科蘿蔔屬（Raphanus sativus），我們食用的肥大部位其實是由下胚軸與主根共同膨大而成的肉質根。'
      },
      {
        id: 'mn-2',
        label: '分切部位比例',
        text: '上段甜度最高（約 5.5–6.5° Brix）；中段澱粉與水分均衡；尾段異硫氰酸鹽濃度可達上段的 2.5 倍。'
      }
    ],
    footnotes: [
      '1. 行政院農業委員會高雄區農業改良場〈美濃白玉蘿蔔栽培管理與採後保鮮技術報告〉，2024。',
      '2. McGee, Harold. On Food and Cooking: The Science and Lore of the Kitchen. Scribner, 2004.'
    ]
  },
  {
    id: 'simmered-dashi-chemistry',
    slug: 'simmered-dashi-chemistry',
    issueCode: 'VOL. 04 · 餐桌科學',
    title: '十字花科的味覺密碼：為什麼生吃辛辣、熟食清甜？',
    subtitle: '從芥子酶與異硫氰酸鹽的相遇，讀懂蘿蔔在不同溫度下的兩種靈魂',
    category: '餐桌料理',
    date: '2026年11月18日',
    readTime: '5 分鐘閱讀',
    author: '陳映如',
    location: '台北 · 實驗廚房',
    image: '/src/assets/images/article_radish_soup_1795754877761.jpg',
    imageCaption: '圖 2 — 經米湯川燙再以昆布高湯慢燉的白蘿蔔，細胞壁完整而湯汁完全浸透。',
    excerpt:
      '完整的白蘿蔔其實並不辣。真正觸發辛辣感的，是下刀切絲或研磨瞬間細胞破裂引發的酵素反應。掌握溫度與切法，就能自由切換蘿蔔的風味光譜。',
    pullQuote:
      '「刀鋒的方向與火候的快慢，決定了你遇見的是凜冽的辛香，還是溫順的甜潤。」',
    paragraphs: [
      '許多人對白蘿蔔的第一印象是微妙的辛辣刺鼻，但若有機會直接輕舔未經破壞的蘿蔔切面，你會發現那股辛辣幾乎微乎其微。在植物體內，「硫代葡萄糖苷」（Glucosinolates）與「芥子酶」（Myrosinase）原本被安靜地隔離在不同的細胞結構中，唯有當動物啃咬、或是廚師以刀刃切斷、用磨泥器磨碎細胞壁時，兩者才會相遇並迅速反應，生成帶有揮發性辛辣氣味的「異硫氰酸鹽」（Isothiocyanates）。',
      '這項防禦機制在料理上卻成了極佳的風味開關。如果你追求日式天婦羅旁那撮醒腦解膩的蘿蔔泥，不妨採用「畫圓研磨」搭配較細的陶瓷磨板，刻意破壞更多細胞壁讓酵素充分作用，並在磨好後靜置三分鐘讓辛香氣息達到巔峰；相反地，若希望涼拌蘿蔔絲爽口不嗆，只需順著縱向纖維切絲，減少細胞橫斷面的破損，再以冰水輕輕漂洗五分鐘，揮發性辣味分子便會隨水流散去，只留下如水梨般的脆甜。',
      '進入加熱階段後，化學反應出現更迷人的轉折。當溫度超過攝氏六十度，芥子酶便開始失去活性，無法繼續製造新的辣味；同時原本產生的揮發性辛辣物質也會隨著水蒸氣逸散。此時植物細胞內的天然糖分不再被辣味掩蓋，在漫長的燉煮中逐漸凸顯出來。',
      '傳統日式料理在燉煮蘿蔔前，習慣先放入洗米水（或少量生米）中煮至半透明再清洗，這道稱為「下茹で」的工序大有學問：米粒釋出的澱粉能吸附並帶走蘿蔔表層的草腥味與苦澀物質，同時讓表面形成一層極薄的保護膜，防止長時間滾煮時邊緣糊散。接著再浸入冷的昆布高湯中緩慢升溫，讓蘿蔔在熱脹冷縮的微弱對流中吸飽鮮味，這正是高湯白玉入口即化的秘密。'
    ],
    marginNotes: [
      {
        id: 'mn-3',
        label: '溫度臨界點',
        text: '芥子酶在 60°C 以上迅速失活；果膠甲酯酶則在 65–75°C 最活躍，能強化細胞壁鈣橋，使蘿蔔久煮不爛。'
      }
    ],
    footnotes: [
      '1. Fenwick, G. R., et al. "Glucosinolates and their breakdown products in food and food plants." Critical Reviews in Food Science & Nutrition, 1983.'
    ]
  },
  {
    id: 'aged-caipu-heritage',
    slug: 'aged-caipu-heritage',
    issueCode: 'VOL. 04 · 飲食文化',
    title: '日曬與陶甕的對話：從白蘿蔔到二十年黑金老菜脯',
    subtitle: '時間如何把含水量超過九成的冬季蔬菜，凝鍊成客庄廚房裡的黑色琥珀',
    category: '飲食文化',
    date: '2026年11月10日',
    readTime: '7 分鐘閱讀',
    author: '邱文泰',
    location: '新竹北埔 · 三合院禾埕',
    image: '/src/assets/images/article_dried_radish_1795754878502.jpg',
    imageCaption: '圖 3 — 午後日光灑落在竹篩上，剛鹽漬出水的白玉條與陳年黑菜脯並陳對照。',
    excerpt:
      '新鮮蘿蔔有九成四以上是水分，在沒有冰箱的年代，人們用粗鹽、重石與冬陽逼出多餘水氣，再封入陶甕靜待梅納反應，讓平庸的菜頭蛻變為「窮人的人參」。',
    pullQuote:
      '「菜脯不是被風乾的遺骸，而是把冬天的陽光和鹽分鎖進時間裡，等著十年後再於湯鍋裡甦醒。」',
    paragraphs: [
      '每年大寒前後，新竹與苗栗客庄的三合院禾埕上總會鋪開一落落圓形竹篩。那是白蘿蔔一年當中最盛大的告別與重生儀式。選用的多半是纖維較為緊實、肉質厚實的台灣在來種「杙仔蘿蔔」，洗淨泥土後不削皮——因為外皮富含果膠與香氣，保留下來才能在往後漫長的陳放過程中維持嚼勁。',
      '製作老菜脯的第一步是「殺青與壓石」。將切條或整顆剖半的蘿蔔以粗鹽反覆搓揉，層層疊入木桶中，上方壓上數十公斤重的溪石。經過一夜的滲透壓擠壓，原本清脆飽滿的白蘿蔔排出大量苦澀水分，體積縮水將近一半，質地變得柔韌而有彈性。隔日清晨趁著乾燥的九降風與冬日暖陽，將蘿蔔鋪在竹篩上翻曬，白天吸納日照，傍晚收回揉鹽入缸，如此「三曬三壓」反覆七到十天，直到表面乾爽微皺、散發淡淡甘香。',
      '真正賦予老菜脯靈魂的，是封入陶甕後的無聲歲月。裝甕時必須一層菜脯一層粗鹽壓得極實，不留任何空氣縫隙，最後以油紙或牛皮紙封口置於陰涼乾燥的閣樓。在接下來的五年、十年乃至二十年間，蘿蔔內部殘留的胺基酸與還原糖在無氧微酸環境中緩慢進行非酵素褐變（梅納反應）。',
      '第一年菜脯仍呈現淺金黃色，適合炒蛋或煮排骨湯，帶著明亮的鹹香；五年後轉為深褐色，辣味完全褪去；到了第十年以上，通體化為烏黑油亮、宛如黑棗般的「黑金老菜脯」。此時原本的尖銳鹹度已被歲月磨平，取而代之的是近似烏梅、陳皮與木質調的深沉酸香。只需抓一小把洗淨與土雞同燉，不必另加味精，整鍋湯便會泛起溫潤的琥珀光澤，喝下一口，喉間盡是暖意。'
    ],
    marginNotes: [
      {
        id: 'mn-4',
        label: '鹽巴比例考',
        text: '傳統長期陳放老菜脯的生鮮蘿蔔與粗鹽重量比約為 100 : 12，若鹽分過低容易在陳化前段腐敗。'
      }
    ],
    footnotes: [
      '1. 楊昭景《台灣客家飲食文化誌》，台北：玉山社，2019。'
    ]
  },
  {
    id: 'european-cherry-radishes',
    slug: 'european-cherry-radishes',
    issueCode: 'VOL. 04 · 跨國品種',
    title: '櫻桃蘿蔔與法國早餐蘿蔔：二十日成株的歐陸田園小品',
    subtitle: '從日本大白蘿蔔回到西方餐桌，認識生食脆甜的小型紅皮家族',
    category: '風土品種',
    date: '2026年11月02日',
    readTime: '4 分鐘閱讀',
    author: '蘇微風',
    location: '台中新社 · 溫室試驗田',
    image: '/src/assets/images/article_red_radishes_1795754878182.jpg',
    imageCaption: '圖 4 — 剛洗淨的櫻桃蘿蔔與長條雙色法國早餐蘿蔔，切開後內部仍是潔白清脆。',
    excerpt:
      '在台灣談蘿蔔幾乎等同於大白蘿蔔，但在歐陸市場上，直徑不過三公分的紅皮櫻桃蘿蔔才是主角。播種後僅需二十天即可採收，清脆帶胡椒辛香，是法式餐桌最經典的開胃小點。',
    pullQuote:
      '「一小塊發酵無鹽奶油、幾顆撒上鹽之花的紅皮蘿蔔，構成了巴黎小酒館最誠實的春日序曲。」',
    paragraphs: [
      '把東亞常見的巨型大白蘿蔔（Daikon）與歐洲菜籃裡的紅皮小蘿蔔（Radish）放在一起，初見者常會懷疑它們是否真屬同門。事實上，兩者皆源自同一祖先 Raphanus sativus，只是在不同飲食文化的千年選育下，各自演化出截然不同的體型與性格。亞洲偏好深根多汁、適合久煮與醃漬的大根系統；歐洲則偏愛生長週期極短、播種後二十至二十八天即可採收的四季小蘿蔔（二十日蘿蔔）。',
      '其中最具代表性的，莫過於圓潤如紅寶石的「櫻桃蘿蔔」（Cherry Belle），以及頂端鮮紅、尾端雪白的長橢圓形「法國早餐蘿蔔」（French Breakfast Radish）。這類小型蘿蔔的外皮含有豐富的花青素，呈現飽和的緋紅或紫紅色澤，但切開後內裡依然純白如雪。由於生長期極短，細胞壁薄而含水飽滿，入口時先是清脆響亮的喀嚓聲，緊接著是宛如現磨黑胡椒般的微辛尾韻。',
      '正因為那抹恰到好處的辛香，法國人從來不把這類小蘿蔔拿去燉湯。巴黎傳統小酒館最經典的前菜「Radis au beurre」，作法簡單到近乎任性：將連葉帶根洗淨的冰鎮小蘿蔔直接裝盤，附上一小塊高品質的艾許發酵奶油與粗粒海鹽。吃法是取一根蘿蔔，豪邁地沾上一層冰涼微軟的奶油，再輕點幾粒鹽之花整顆送入口中——乳脂的豐腴瞬間包覆了蘿蔔的辛辣，鹽粒則把清甜完全引出，配上一片烤脆的長棍麵包，便是無可取代的田園滋味。'
    ],
    marginNotes: [
      {
        id: 'mn-5',
        label: '陽台種植筆記',
        text: '櫻桃蘿蔔是都市陽台最適合入門的根莖作物，盆深僅需 15 公分，從播種到收成最快只要 22–28 天。'
      }
    ],
    footnotes: [
      '1. Davidson, Alan. The Oxford Companion to Food. Oxford University Press, 2014.'
    ]
  },
  {
    id: 'market-selection-guide',
    slug: 'market-selection-guide',
    issueCode: 'VOL. 04 · 採買保存',
    title: '選蘿蔔的五個手感法則：從葉柄切面看含水與空心度',
    subtitle: '不再憑運氣挑菜頭：市場老攤販不輕易說破的重量感、表皮毛孔與冷藏術',
    category: '採買保存',
    date: '2026年10月25日',
    readTime: '5 分鐘閱讀',
    author: '林書禾',
    location: '台南水仙宮市場',
    image: ATLAS_IMAGE,
    imageCaption: '圖 5 — 四種不同體態與色澤的蘿蔔標本對照，觀察其表皮張力與維管束切面。',
    excerpt:
      '買回家的白蘿蔔切開卻發現中心像海綿一樣「膨心」，往往是採收過晚或存放脫水所致。只要掌握重量密度、表皮鬚根排列與頂端切面三個線索，就能一眼辨別飽水度。',
    pullQuote:
      '「挑蘿蔔靠的不是眼睛看大小，而是手掌掂起來那股沉甸甸、幾乎像握著一瓶水的實心重量。」',
    paragraphs: [
      '走進傳統早市，白蘿蔔總是成堆擺在竹籃或棧板上，外觀看來大同小異，但實際切開後的細緻度卻可能天差地別。最令煮夫煮婦困擾的莫過於「空心」（俗稱膨心或花心）——中心纖維變得疏鬆海綿狀，煮湯不甜、吃起來像咬乾柴。其實空心並非病害，而是蘿蔔進入成熟後期準備抽薹開花時，為了將根部養分向上輸送給花莖，導致中心薄壁細胞失去水分而萎縮的生理現象。',
      '要避開膨心蘿蔔，第一法則是「先掂重量，不貪體積」。兩根大小相近的白蘿蔔，請選擇拿在手裡明顯沉重的那一根，水分充足的實心蘿蔔比重接近於水，手感紮實；若拿起來輕飄飄的，內部多半已經開始疏鬆。第二法則是觀察表皮的細小側根孔洞（俗稱鬚根點）：健康生長的蘿蔔，側根點會呈兩條筆直的縱向排列；若孔洞呈現螺旋狀扭曲排列，代表生長過程曾遇過土壤板結、缺水或熱障礙，纖維通常較粗硬。',
      '第三個關鍵線索藏在頂端的「葉柄切面」。若是連葉帶泥的新鮮蘿蔔，看葉片是否翠綠挺立便知新鮮度；若攤販已經將葉子切平，則要仔細端詳頂端圓心的顏色——新鮮飽水者切面緊實白潤、略帶微青；一旦圓心出現枯黃、凹陷裂紋或黑色小點，就表示採收已久或已經開始老化膨心。',
      '買回家後若一時吃不完，千萬別把整條連葉直接塞進冰箱！蘿蔔葉具有強烈的蒸散作用，會持續從根部把水分抽走供應葉片呼吸，放不到兩天蘿蔔就會變軟起皺。正確作法是在帶回家當天立刻從葉柄上方約兩公分處切離（俗稱斷水），葉片另外泡水炒食，根部則以微濕的廚房紙巾或報紙包裹後裝入塑膠袋、直立擺放於冰箱蔬果室，如此保存兩週依然能維持剛拔起時的脆度。'
    ],
    marginNotes: [
      {
        id: 'mn-6',
        label: '直立存放原則',
        text: '蔬菜在冰箱裡順應原本的重力方向「直立」存放（如蘿蔔、蔥、蘆筍），能減少細胞消耗額外能量對抗重力，大幅延長保鮮期。'
      }
    ],
    footnotes: [
      '1. 台灣農產品採後處理與冷鏈保存實務手冊，2023。'
    ]
  },
  {
    id: 'root-to-leaf-cooking',
    slug: 'root-to-leaf-cooking',
    issueCode: 'VOL. 04 · 餐桌料理',
    title: '整株不浪費的根葉哲學：蘿蔔纓的鹽漬與油炒日常',
    subtitle: '別再把最營養的翠綠頂葉丟進廚餘桶，連削下的厚皮都能成為下飯小菜',
    category: '餐桌料理',
    date: '2026年10月14日',
    readTime: '4 分鐘閱讀',
    author: '陳映如',
    location: '台北 · 日常餐桌',
    image: '/src/assets/images/article_radish_soup_1795754877761.jpg',
    imageCaption: '圖 6 — 清湯旁佐上一小碟細切蘿蔔葉末與柴魚花，是最樸素也最完整的節氣餐桌。',
    excerpt:
      '從營養密度來看，蘿蔔葉（蘿蔔纓）所含的維生素 C 與鈣質遠高於白色的根部。學會「菜飯」與「淺漬雪裡紅」的做法，一根蘿蔔便能撐起整頓晚餐的色香味。',
    pullQuote:
      '「把蘿蔔葉切碎揉鹽，過夜後和著熱白飯與麻油拌勻，那是土地給人不加修飾的慷慨。」',
    paragraphs: [
      '在超級市場買到的白蘿蔔，頂端葉片多半已被工整削去，只留下一小段光禿的切口。然而只要在早市遇見連著茂密青葉的「帶葉蘿蔔」，老饕往往會立刻抱回兩根——因為比起白色根部，那把常被當作廢棄物的翠綠「蘿蔔纓」，才是整株植物生命力與營養最集中的所在。每百克蘿蔔葉的維生素 C 含量是根部的兩倍以上，更富含維生素 A、葉酸與膳食纖維，微帶芥菜般的清苦與辛香。',
      '處理帶葉蘿蔔最迷人的方式，是做成家常「蘿蔔葉菜飯」。將嫩葉與細梗洗淨瀝乾，均勻撒上佔葉重約百分之三的海鹽輕揉十秒，靜置二十分鐘擠乾澀水後切得細碎。鍋中下少許香油或豬油，爆香蝦皮、吻仔魚或白芝麻，再倒入蘿蔔葉碎大火快炒三十秒，立刻拌入剛煮好還冒著熱氣的白米飯裡。翠綠的菜末裹著晶瑩油光，咬下時清脆爽口，鹹香裡透著一絲青草微辛，不需要多餘配菜就能讓人連扒兩碗。',
      '除了葉片，燉煮白蘿蔔時削下來的外皮也值得被溫柔對待。由於蘿蔔皮下三公釐處纖維較粗、較難燉軟，做關東煮時通常會「厚削」掉外層；這條長長的白皮千萬別扔，切成四公分細絲後以少許鹽抓醃十分鐘，擠掉水分，接著淋上烏醋、醬油、幾滴辣油與少許砂糖冷藏醃漬半天，立刻變身為清脆開胃的「涼拌醬漬蘿蔔皮」。從葉尖、厚皮到實心根肉，整株蘿蔔在廚房裡完成了零浪費的循環。'
    ],
    marginNotes: [
      {
        id: 'mn-7',
        label: '保存小撇步',
        text: '新鮮蘿蔔葉若當日未烹調，可滾水川燙 15 秒後立刻過冰水擠乾，分小份冷凍，隨時拿來煮味噌湯或炒豆乾都極為方便。'
      }
    ],
    footnotes: [
      '1. 衛生福利部食品藥物管理署〈台灣食品營養成分資料庫〉蘿蔔與蘿蔔葉比較條目。'
    ]
  }
];

export const VARIETIES: RadishVariety[] = [
  {
    id: 'mino-baiyu',
    accession: 'SPEC-01',
    name: '美濃白玉蘿蔔',
    scientificName: 'Raphanus sativus var. longipinnatus',
    alias: '小蘿蔔、白玉大根',
    origin: '台灣高雄美濃',
    season: '11 月下旬 — 翌年 1 月',
    soilType: '高屏溪流域細砂質壤土',
    lengthCm: '15 — 22 cm',
    weightG: '250 — 400 g',
    sweetness: 9,
    crispness: 8,
    pungency: 2,
    summary:
      '台灣冬季最具代表性的小巧品種，不用削皮即可整根料理。表皮薄嫩如白玉，肉質細緻幾乎無粗纖維，生食清甜、入湯極快透味，產季短暫而珍貴。',
    culinaryPairings: ['排骨玉米蘿蔔湯', '整根關東煮', '柚子胡椒淺漬', '老菜脯雙蘿蔔雞湯'],
    botanicalNote:
      '源自日本引進之小型早生白蘿蔔品系，經美濃砂質土壤與冬日乾燥東北風長期馴化，形成獨特的緊緻細膩口感。'
  },
  {
    id: 'taiwan-gaizi',
    accession: 'SPEC-02',
    name: '台灣杙仔在來種',
    scientificName: 'Raphanus sativus cv. Gaizi',
    alias: '大菜頭、矸仔蘿蔔',
    origin: '台灣雲林、彰化、新竹客庄',
    season: '12 月 — 翌年 3 月',
    soilType: '深厚肥沃沖積壤土',
    lengthCm: '25 — 35 cm',
    weightG: '900 — 1,600 g',
    sweetness: 7,
    crispness: 7,
    pungency: 5,
    summary:
      '台灣傳統市場最經典的大體型蘿蔔，因外型上窄下寬略似木樁（杙仔）或酒瓶（矸仔）而得名。固形物含量高、水份釋出穩定，是製作港式蘿蔔糕與日曬菜脯的唯一首選。',
    culinaryPairings: ['在來米漿菜頭粿', '三曬陳年老菜脯', '紅燒牛腩燉蘿蔔', '傳統肉羹湯底'],
    botanicalNote:
      '相較於水分過多的新改良雜交種，杙仔在來種擁有較高的澱粉與細胞壁果膠含量，蒸炊時能撐起米漿結構而不致濕軟塌陷。'
  },
  {
    id: 'cherry-belle',
    accession: 'SPEC-03',
    name: '櫻桃二十日蘿蔔',
    scientificName: 'Raphanus sativus var. sativus',
    alias: '四季紅皮蘿蔔、法國小蘿蔔',
    origin: '歐洲地中海沿岸 / 荷蘭選育',
    season: '全年溫室 / 10 月 — 4 月露地',
    soilType: '排水良好疏鬆腐植土',
    lengthCm: '2.5 — 3.5 cm (直徑)',
    weightG: '15 — 30 g',
    sweetness: 6,
    crispness: 10,
    pungency: 7,
    summary:
      '外皮呈飽和亮麗的櫻桃紅，切開內部為純白脆肉。從播種到收成僅約二十至二十八天，適合生食切片拌入生菜沙拉，或對半切開沾海鹽與發酵奶油直接品嘗。',
    culinaryPairings: ['法式奶油鹽之花', '薄切柑橘油醋沙拉', '糖醋粉紅漬物', '三明治脆口夾餡'],
    botanicalNote:
      '表皮紅色素主要為花青素（Pelargonidin），遇酸後會呈現更明亮的珊瑚粉紅色，因此常被用來製作天然染色的粉紅醋漬蘿蔔。'
  },
  {
    id: 'watermelon-radish',
    accession: 'SPEC-04',
    name: '心裡美西瓜蘿蔔',
    scientificName: 'Raphanus sativus \'Red Meat\'',
    alias: '心裡美、紫心蘿蔔',
    origin: '中國華北傳統品種',
    season: '10 月 — 翌年 2 月',
    soilType: '中性至微鹼性深層砂壤土',
    lengthCm: '7 — 10 cm (圓徑)',
    weightG: '220 — 380 g',
    sweetness: 8,
    crispness: 9,
    pungency: 4,
    summary:
      '外表呈淡青灰白，樸素得幾乎讓人忽略，橫向一刀切開卻綻放出如紅肉西瓜般的豔麗紫紅放射紋理。甜度高而辛辣溫和，薄切擺盤極具戲劇張力。',
    culinaryPairings: ['薄片生魚片佐料', '芝麻油糖醋涼拌', '烤根莖溫沙拉', '起司盤解膩配菜'],
    botanicalNote:
      '與一般紅皮白肉的櫻桃蘿蔔恰好相反，心裡美蘿蔔把花青素集中儲存於內部木質部薄壁細胞中，生吃微帶水果般的清甜果香。'
  }
];

export const CULINARY_GUIDES: CulinaryGuide[] = [
  {
    id: 'kombu-daikon',
    indexLabel: '食譜 01 · 冬季熱湯',
    title: '昆布柴魚燉透心白玉',
    subtitle: '以冷水浸泡昆布與米湯預煮，鎖住蘿蔔甜味並避免久煮破角',
    prepTime: '20 分鐘',
    cookTime: '55 分鐘',
    baseServingsLabel: '2 人份',
    recommendedVariety: '美濃白玉蘿蔔或杙仔中段',
    image: '/src/assets/images/article_radish_soup_1795754877761.jpg',
    description:
      '一道看似平凡卻最考驗火候耐心的冬日料理。切厚圓段後修整銳角（面取）並於背面劃十字刀，能讓高湯均勻穿透中心。',
    ingredients: [
      { name: '白蘿蔔中段（厚切 2.5cm）', amount: 400, unit: 'g', note: '約 4 至 5 厚塊' },
      { name: '北海道利尻昆布', amount: 10, unit: 'g', note: '拭淨表面灰塵勿水洗' },
      { name: '冷水（高湯底）', amount: 800, unit: 'ml' },
      { name: '生白米（預煮去澀用）', amount: 15, unit: 'g', note: '或改用洗米水 600ml' },
      { name: '薄口醬油', amount: 15, unit: 'ml', note: '保持湯色清澈' },
      { name: '味醂', amount: 15, unit: 'ml' },
      { name: '海鹽', amount: 3, unit: 'g' }
    ],
    steps: [
      '將蘿蔔厚切 2.5 公分圓塊，厚削去皮約 3 公釐，並將上下緣銳角削圓，其中一面輕劃深度約 0.5 公分的十字刀。',
      '把蘿蔔塊放入冷水鍋中，加入生米 15g，中火煮滾後轉微火煮 15 分鐘，至竹籤可刺入約一半深度後撈起洗淨表面米糊。',
      '昆布提前浸泡於 800ml 冷水中 30 分鐘，開中小火加熱至鍋邊冒出細小氣泡時（約 80°C）夾出昆布，避免久煮產生黏液。',
      '放入預煮好的蘿蔔，加入薄口醬油、味醂與海鹽，蓋上烘焙紙製成的落蓋，以最小火微滾燉煮 35 分鐘至半透明。',
      '關火後靜置於鍋中降溫回溫 20 分鐘（餘熱滲透階段），食用前再復熱至微滾即可。'
    ]
  },
  {
    id: 'turnip-cake',
    indexLabel: '食譜 02 · 節氣米食',
    title: '在來米漿金黃菜頭粿',
    subtitle: '掌握在來米粉、水與蘿蔔絲的黃金結構比，煎出外酥內嫩的古早味',
    prepTime: '30 分鐘',
    cookTime: '50 分鐘',
    baseServingsLabel: '1 模（約 4 人份）',
    recommendedVariety: '台灣杙仔在來種（高固形物、不糊爛）',
    image: '/src/assets/images/hero_daikon_harvest_1795754876764.jpg',
    description:
      '台式菜頭粿不加玉米粉或太白粉，全靠純在來米漿與蘿蔔原汁撐起軟嫩又彈牙的口感。蘿蔔絲切粗絲保留纖維口感，煎焦後香氣倍增。',
    ingredients: [
      { name: '台灣在來白蘿蔔（刨粗絲）', amount: 600, unit: 'g', note: '選用重實老種' },
      { name: '純在來米粉', amount: 200, unit: 'g' },
      { name: '冷開水（調粉漿用）', amount: 250, unit: 'ml' },
      { name: '清湯或清水（煮蘿蔔絲）', amount: 350, unit: 'ml' },
      { name: '乾香菇與蝦米（切碎爆香）', amount: 45, unit: 'g' },
      { name: '白胡椒粉', amount: 4, unit: 'g' },
      { name: '海鹽', amount: 8, unit: 'g' }
    ],
    steps: [
      '在來米粉與 250ml 冷開水充分拌勻至無顆粒，靜置 15 分鐘讓粉粒完全吸水。',
      '炒鍋下少許油爆香蝦米、香菇碎與紅蔥頭，接著放入粗蘿蔔絲拌炒至微軟出水，倒入 350ml 清水、鹽與白胡椒粉煮滾 5 分鐘至蘿蔔變透明。',
      '將火轉至極小火，邊攪拌粉漿邊分三次倒入滾燙的蘿蔔絲鍋中，迅速拌勻成濃稠糊狀立即離火。',
      '填入抹油的耐熱蒸模中抹平表面，外鍋放入足量熱水，大火蒸約 45 至 50 分鐘至竹籤插入抽出不沾黏生漿。',
      '放涼至少 4 小時待結構定型後再切片，以平底鍋中小火雙面慢煎至金黃微脆。'
    ]
  },
  {
    id: 'sun-dried-caipu',
    indexLabel: '食譜 03 · 傳統保存',
    title: '三日冬陽爽脆菜脯',
    subtitle: '家庭陽台版鹽壓日曬工藝，留住冬天清脆鹹香的常備菜',
    prepTime: '20 分鐘',
    cookTime: '3 日日曬',
    baseServingsLabel: '1 罐成品（約 300g）',
    recommendedVariety: '台灣在來種或帶皮美濃蘿蔔',
    image: '/src/assets/images/article_dried_radish_1795754878502.jpg',
    description:
      '相較於需陳放十年的黑金老菜脯，三天即可完成的「脆菜脯」保有爽口咬勁與明亮的蘿蔔清香，最適合配白粥、炒菜脯蛋或拌辣椒豆豉。',
    ingredients: [
      { name: '帶皮白蘿蔔（切粗長條）', amount: 1000, unit: 'g', note: '保留外皮增加脆度' },
      { name: '天然日曬粗海鹽', amount: 60, unit: 'g', note: '約蘿蔔總重 6%' },
      { name: '白砂糖（提鮮柔和鹹度）', amount: 15, unit: 'g' },
      { name: '冷開水（最後洗淨表面餘鹽）', amount: 200, unit: 'ml' }
    ],
    steps: [
      '白蘿蔔刷洗乾淨後擦乾表面生水，連皮切成長約 6 公分、寬 1 公分的均勻長條（切太細日曬後易過鹹）。',
      '放入大盆中分次撒入粗海鹽反覆抓揉 3 分鐘，上方蓋盤並壓上約 3 公斤重物（如裝滿水的鑄鐵鍋），靜置一夜逼出苦水。',
      '隔日將出水的蘿蔔條瀝乾，均勻平鋪於透氣竹篩或網架上，置於通風且日照充足處曝曬 6 小時。',
      '連續日曬 2 至 3 天（傍晚收回室內避免露水回潮），直到蘿蔔條縮水至原體積約四成、表面乾爽但彎折仍有彈性。',
      '以冷開水快速沖去過多結晶鹽並徹底風乾 2 小時，拌入少許白砂糖裝入乾燥玻璃罐冷藏保存，可存放三個月以上。'
    ]
  }
];
