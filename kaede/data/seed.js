/* デモ用のサンプルデータ（モック）。実データではありません。 */
window.KAEDE_SEED = {
  companies: [
    { id:"c-001", name:"株式会社グロースプロパティ",   login:"growth",  pass:"demo", type:"管理会社", tel:"03-0000-0001", person:"諌山" },
    { id:"c-002", name:"さくら不動産管理株式会社",     login:"sakura",  pass:"demo", type:"管理会社", tel:"03-0000-0002", person:"山田" },
    { id:"c-003", name:"中村（個人オーナー）",         login:"owner",   pass:"demo", type:"オーナー", tel:"090-0000-0003", person:"中村" },
    { id:"office", name:"高齢者賃貸住宅普及支援機構 事務局",           login:"kaede",   pass:"demo", type:"事務局",   tel:"03-0000-0000", person:"事務局" }
  ],
  properties: [
    { id:"P-0001", companyId:"c-001", building:"レジディア大塚", room:"405", city:"豊島区",
      address:"東京都豊島区上池袋1丁目37-5", stations:["JR山手線 大塚駅 徒歩9分","東武東上線 北池袋駅 徒歩11分"], walk:9,
      layout:"1LDK", area:58.1, built:"2009年2月", floor:"4階 / 8階建", structure:"RC造",
      rent:296000, admin_fee:25000, deposit:"1ヶ月", key_money:"2ヶ月", move_in:"相談",
      elderly:"可", watch:true, barrier:["段差なし","エレベーター","手すり"], guarantor:"不要（保証会社利用）",
      note:"見守りサービス付き。管理会社が転貸人となるため、年齢を理由とした一律の審査はありません。",
      images:[], status:"published", updated:"2026-11-28" },

    { id:"P-0002", companyId:"c-001", building:"レジディア三田", room:"902", city:"港区",
      address:"東京都港区三田3丁目1-1", stations:["都営浅草線 泉岳寺駅 徒歩6分"], walk:6,
      layout:"1K", area:26.4, built:"2014年8月", floor:"9階 / 14階建", structure:"RC造",
      rent:168000, admin_fee:12000, deposit:"1ヶ月", key_money:"1ヶ月", move_in:"即可",
      elderly:"要相談", watch:true, barrier:["段差なし","エレベーター"], guarantor:"不要（保証会社利用）",
      note:"オートロック・宅配ボックスあり。単身の方向け。",
      images:[], status:"published", updated:"2026-11-30" },

    { id:"P-0003", companyId:"c-002", building:"さくらハイツ練馬", room:"103", city:"練馬区",
      address:"東京都練馬区豊玉北5丁目12-3", stations:["西武池袋線 練馬駅 徒歩7分"], walk:7,
      layout:"2DK", area:42.0, built:"1998年4月", floor:"1階 / 4階建", structure:"RC造",
      rent:98000, admin_fee:5000, deposit:"なし", key_money:"なし", move_in:"即可",
      elderly:"可", watch:false, barrier:["段差なし","手すり"], guarantor:"不要（保証会社利用）",
      note:"1階・段差なし。室内に手すりを設置済み。生活保護受給中の方もご相談ください。",
      images:[], status:"published", updated:"2026-11-20" },

    { id:"P-0004", companyId:"c-002", building:"さくらコーポ板橋", room:"201", city:"板橋区",
      address:"東京都板橋区常盤台2丁目8-9", stations:["東武東上線 ときわ台駅 徒歩4分"], walk:4,
      layout:"1DK", area:30.5, built:"1992年6月", floor:"2階 / 3階建", structure:"鉄骨造",
      rent:76000, admin_fee:3000, deposit:"1ヶ月", key_money:"なし", move_in:"2027年1月",
      elderly:"可", watch:true, barrier:[], guarantor:"不要（保証会社利用）",
      note:"エレベーターはありません。階段の上り下りが可能な方向けです。",
      images:[], status:"published", updated:"2026-11-18" },

    { id:"P-0005", companyId:"c-003", building:"中村アパート", room:"B棟1号", city:"足立区",
      address:"東京都足立区西新井4丁目2-11", stations:["東武大師線 大師前駅 徒歩5分"], walk:5,
      layout:"2K", area:36.2, built:"1986年3月", floor:"1階 / 2階建", structure:"木造",
      rent:62000, admin_fee:2000, deposit:"なし", key_money:"なし", move_in:"即可",
      elderly:"可", watch:false, barrier:["段差なし"], guarantor:"連帯保証人なしでも相談可",
      note:"大家が同じ敷地内に居住。日常の様子を気にかけられる環境です。ペット相談可。",
      images:[], status:"published", updated:"2026-12-01" },

    { id:"P-0006", companyId:"c-002", building:"さくらレジデンス江戸川", room:"506", city:"江戸川区",
      address:"東京都江戸川区船堀3丁目5-2", stations:["都営新宿線 船堀駅 徒歩3分"], walk:3,
      layout:"1LDK", area:45.8, built:"2007年11月", floor:"5階 / 9階建", structure:"RC造",
      rent:132000, admin_fee:8000, deposit:"1ヶ月", key_money:"1ヶ月", move_in:"相談",
      elderly:"可", watch:true, barrier:["段差なし","エレベーター","手すり"], guarantor:"不要（保証会社利用）",
      note:"駅前。スーパー・病院が徒歩圏内。見守り機器の設置に対応しています。",
      images:[], status:"published", updated:"2026-11-25" },

    { id:"P-0007", companyId:"c-001", building:"レジディア錦糸町", room:"708", city:"墨田区",
      address:"東京都墨田区江東橋4丁目9-1", stations:["JR総武線 錦糸町駅 徒歩8分"], walk:8,
      layout:"1LDK", area:40.2, built:"2016年3月", floor:"7階 / 12階建", structure:"RC造",
      rent:178000, admin_fee:15000, deposit:"1ヶ月", key_money:"2ヶ月", move_in:"相談",
      elderly:"要相談", watch:true, barrier:["段差なし","エレベーター"], guarantor:"不要（保証会社利用）",
      note:"築浅。ご夫婦での入居も可能です。",
      images:[], status:"pending", updated:"2026-12-02" },

    { id:"P-0008", companyId:"c-003", building:"中村コーポ梅島", room:"202", city:"足立区",
      address:"東京都足立区梅島2丁目1-4", stations:["東武スカイツリーライン 梅島駅 徒歩6分"], walk:6,
      layout:"1K", area:22.5, built:"1990年9月", floor:"2階 / 2階建", structure:"木造",
      rent:48000, admin_fee:2000, deposit:"なし", key_money:"なし", move_in:"即可",
      elderly:"可", watch:false, barrier:[], guarantor:"連帯保証人なしでも相談可",
      note:"",
      images:[], status:"draft", updated:"2026-12-02" },

    { id:"P-0009", companyId:"c-002", building:"さくらハイツ練馬", room:"305", city:"練馬区",
      address:"東京都練馬区豊玉北5丁目12-3", stations:["西武池袋線 練馬駅 徒歩7分"], walk:7,
      layout:"2DK", area:42.0, built:"1998年4月", floor:"3階 / 4階建", structure:"RC造",
      rent:102000, admin_fee:5000, deposit:"なし", key_money:"なし", move_in:"即可",
      elderly:"可", watch:false, barrier:["エレベーター"], guarantor:"不要（保証会社利用）",
      note:"",
      images:[], status:"closed", updated:"2026-10-30" }
  ],
  // 「物件情報を投げるだけ」で事務局に代行してもらう依頼
  requests: [
    { id:"R-0001", companyId:"c-003", created:"2026-12-01", status:"受付済",
      body:"西新井の物件、空きが出ました。1K・22.5㎡・家賃48,000円・共益費2,000円・敷金礼金なし。詳細は募集図面を後でFAXします。",
      files:["（添付なし）"] }
  ]
};
