// POKE SiteCam 網站文字（10 種語言）。兩個頁面共用。
// {email} 會換成下面的 EMAIL。
const EMAIL = "chopibird.azure.skies@gmail.com";
const LANGS = [
  ["zh-Hant", "繁體中文"], ["zh-Hans", "简体中文"], ["en", "English"], ["ja", "日本語"], ["ko", "한국어"],
  ["es", "Español"], ["vi", "Tiếng Việt"], ["th", "ไทย"], ["id", "Bahasa Indonesia"], ["ar", "العربية"]
];

const T = {
"zh-Hant": {
  nav: { support: "支援", privacy: "隱私權政策" },
  tagline: "單手拍工地照・寫字板・PDF報表",
  privacy: {
    title: "隱私權政策",
    updated: "生效日期：2026 年 12 月 4 日",
    intro: "POKE SiteCam（以下稱「本 App」）由 ChoPiBird Studio 開發。本 App 不需要帳號，也不收集任何個人資料。",
    sections: [
      ["我們不收集資料", "本 App 沒有廣告、沒有分析或追蹤工具，也沒有任何第三方 SDK。你拍的照片和輸入的內容都只存在你的裝置上，我們看不到，也不會上傳到任何伺服器。"],
      ["相機", "用來拍攝工地照片。照片存在本 App 的資料裡。"],
      ["位置", "只在使用 App 時讀取，用來把拍攝地點的 GPS 座標記在照片和浮水印上。座標只存在你的裝置上，不會傳給我們。你可以隨時在 iOS「設定」關閉位置權限，App 仍可正常拍照。"],
      ["照片圖庫", "用來從相簿匯入照片或 Logo 圖片，以及在你開啟「拍攝後同時存到『照片』」時另存照片。我們不會讀取你沒有選取的照片。"],
      ["資料的保存與刪除", "案場、寫字板、照片與設定都存在你的裝置上。刪除 App 會一併刪除這些資料；你也可以在 App 的「設定」中清除照片或重置。備份檔存放在哪裡由你決定。"],
      ["分享", "只有在你主動分享或匯出時，照片或 PDF 才會透過 iOS 分享面板，送到你選擇的 App 或對象。"],
      ["App 內購買", "付款由 Apple 的 App Store 處理，我們拿不到你的付款資訊。"],
      ["寄信給我們", "如果你寄 Email 給我們，我們只會用你的 Email 地址和信件內容回覆問題，不會用於其他用途，也不會提供給第三方。"],
      ["兒童", "本 App 不收集任何人的個人資料，包括兒童。"],
      ["政策變更", "本政策若有變更，會更新在這個頁面並修改生效日期。"]
    ],
    contact: "有任何問題，請寄信到 {email}。"
  },
  support: {
    title: "支援與常見問題",
    intro: "使用 POKE SiteCam 遇到問題或有任何建議，歡迎來信。",
    contactTitle: "聯絡我們",
    contact: "寄信到 {email}。從 App 的「設定 › 來信諮詢」寄信，會自動附上 App 與 iOS 版本，方便我們查問題。通常會在幾個工作天內回覆。",
    faqTitle: "常見問題",
    faq: [
      ["換手機時，資料怎麼搬過去？", "在舊手機到「設定 › 備份到檔案」，把備份檔存到 iCloud 雲碟或傳到新手機；再到新手機的「設定 › 從備份還原」選這個檔案。"],
      ["照片存在哪裡？", "照片存在 App 裡，依案場與施工項目分類。想在「照片」App 裡也看到，請開啟「設定 › 拍攝後同時存到『照片』」。"],
      ["浮水印沒有顯示座標？", "請到 iOS「設定 › POKE SiteCam › 位置」，選「使用 App 期間」。"],
      ["換手機或重新安裝後，俏皮主題不見了？", "到「設定 › 支持創作者」按「恢復購買」，使用同一個 Apple 帳號就能找回。"],
      ["怎麼換語言？", "到「設定 › 語言」選好後，從背景關掉 App 再重新打開。"],
      ["想再看一次使用教學？", "到「設定 › 功能介紹」。"]
    ]
  }
},
"zh-Hans": {
  nav: { support: "支持", privacy: "隐私政策" },
  tagline: "单手拍工地照・记录牌・PDF报表",
  privacy: {
    title: "隐私政策",
    updated: "生效日期：2026 年 12 月 4 日",
    intro: "POKE SiteCam（以下简称“本 App”）由 ChoPiBird Studio 开发。本 App 无需账号，也不收集任何个人信息。",
    sections: [
      ["我们不收集数据", "本 App 没有广告、没有分析或追踪工具，也没有任何第三方 SDK。你拍摄的照片和输入的内容只保存在你的设备上，我们看不到，也不会上传到任何服务器。"],
      ["相机", "用于拍摄工地照片。照片保存在本 App 的数据中。"],
      ["位置", "仅在使用 App 时读取，用于把拍摄地点的 GPS 坐标记录在照片和水印上。坐标只保存在你的设备上，不会发送给我们。你可以随时在 iOS“设置”中关闭位置权限，App 仍可正常拍照。"],
      ["照片图库", "用于从相册导入照片或 Logo 图片，以及在你开启“拍摄后同时存到‘照片’”时另存照片。我们不会读取你没有选择的照片。"],
      ["数据的保存与删除", "项目、记录牌、照片与设置都保存在你的设备上。删除 App 会一并删除这些数据；你也可以在 App 的“设置”中清除照片或重置。备份文件存放在哪里由你决定。"],
      ["分享", "只有在你主动分享或导出时，照片或 PDF 才会通过 iOS 分享面板，发送到你选择的 App 或对象。"],
      ["App 内购买", "付款由 Apple 的 App Store 处理，我们无法获得你的付款信息。"],
      ["给我们发邮件", "如果你给我们发邮件，我们只会用你的邮箱地址和邮件内容回复问题，不会用于其他用途，也不会提供给第三方。"],
      ["儿童", "本 App 不收集任何人的个人信息，包括儿童。"],
      ["政策变更", "本政策如有变更，会更新在此页面并修改生效日期。"]
    ],
    contact: "如有任何问题，请发邮件至 {email}。"
  },
  support: {
    title: "支持与常见问题",
    intro: "使用 POKE SiteCam 遇到问题或有任何建议，欢迎来信。",
    contactTitle: "联系我们",
    contact: "发邮件至 {email}。从 App 的“设置 › 邮件咨询”发信，会自动附上 App 与 iOS 版本，方便我们排查。通常会在几个工作日内回复。",
    faqTitle: "常见问题",
    faq: [
      ["换手机时，数据怎么迁移？", "在旧手机进入“设置 › 备份到‘文件’”，把备份文件存到 iCloud 云盘或传到新手机；再在新手机的“设置 › 从备份恢复”选择这个文件。"],
      ["照片存在哪里？", "照片保存在 App 里，按项目与施工内容分类。想在“照片”App 中也看到，请开启“设置 › 拍摄后同时存到‘照片’”。"],
      ["水印没有显示坐标？", "请到 iOS“设置 › POKE SiteCam › 位置”，选择“使用 App 期间”。"],
      ["换手机或重新安装后，俏皮主题不见了？", "进入“设置 › 支持创作者”点“恢复购买”，使用同一个 Apple 账号即可找回。"],
      ["怎么切换语言？", "进入“设置 › 语言”选好后，从后台关闭 App 再重新打开。"],
      ["想再看一次使用教程？", "进入“设置 › 功能介绍”。"]
    ]
  }
},
"en": {
  nav: { support: "Support", privacy: "Privacy Policy" },
  tagline: "One-Handed Site Photos & PDFs",
  privacy: {
    title: "Privacy Policy",
    updated: "Effective date: December 4, 2026",
    intro: "POKE SiteCam (“the app”) is developed by ChoPiBird Studio. The app needs no account and does not collect any personal data.",
    sections: [
      ["We don’t collect data", "The app has no ads, no analytics or tracking tools, and no third-party SDKs. The photos you take and the details you enter stay on your device. We can’t see them, and they are never uploaded to any server."],
      ["Camera", "Used to take jobsite photos. Photos are stored inside the app."],
      ["Location", "Read only while you use the app, to record the GPS coordinates of where a photo was taken on the photo and its watermark. Coordinates stay on your device and are never sent to us. You can turn off location access in iOS Settings at any time; the camera still works."],
      ["Photo library", "Used to import photos or logo images from your library, and to save a copy of your photos when you turn on “Also save to Photos after taking.” We never read photos you didn’t pick."],
      ["Storing and deleting data", "Sites, boards, photos and settings are stored on your device. Deleting the app deletes all of this data. You can also clear photos or reset the app in Settings. Backup files go wherever you choose to save them."],
      ["Sharing", "Photos or PDFs leave the app only when you share or export them yourself, through the iOS share sheet, to the app or person you choose."],
      ["In-app purchases", "Payments are handled by Apple’s App Store. We never receive your payment information."],
      ["Emailing us", "If you email us, we use your email address and message only to reply to you. We don’t use it for anything else or share it with anyone."],
      ["Children", "The app does not collect personal data from anyone, including children."],
      ["Changes to this policy", "If this policy changes, we will update this page and its effective date."]
    ],
    contact: "Questions? Email us at {email}."
  },
  support: {
    title: "Support & FAQ",
    intro: "Having trouble with POKE SiteCam, or have an idea? We’d love to hear from you.",
    contactTitle: "Contact us",
    contact: "Email {email}. If you write from Settings › Contact us in the app, the app and iOS versions are added for you, which helps us look into the problem. We usually reply within a few business days.",
    faqTitle: "FAQ",
    faq: [
      ["How do I move my data to a new phone?", "On your old phone, go to Settings › Back up to Files and save the backup to iCloud Drive or send it to your new phone. On the new phone, go to Settings › Restore from backup and pick that file."],
      ["Where are my photos stored?", "Photos are stored in the app, sorted by site and work item. To also see them in the Photos app, turn on Settings › Also save to Photos after taking."],
      ["The watermark doesn’t show coordinates", "In iOS Settings › POKE SiteCam › Location, choose “While Using the App.”"],
      ["The Playful theme is gone after changing phones or reinstalling", "Go to Settings › Support the creator and tap Restore purchases, using the same Apple Account."],
      ["How do I change the language?", "Pick a language in Settings › Language, then close the app from the app switcher and open it again."],
      ["How do I see the tutorial again?", "Go to Settings › Tour."]
    ]
  }
},
"ja": {
  nav: { support: "サポート", privacy: "プライバシーポリシー" },
  tagline: "片手で撮る工事写真・黒板・PDF",
  privacy: {
    title: "プライバシーポリシー",
    updated: "施行日：2026年12月4日",
    intro: "POKE SiteCam（以下「本アプリ」）は ChoPiBird Studio が開発しています。本アプリはアカウント不要で、個人情報を一切収集しません。",
    sections: [
      ["データを収集しません", "本アプリには広告、解析・トラッキングツール、第三者の SDK は含まれていません。撮影した写真や入力した内容は端末内にのみ保存され、私たちが見ることはなく、サーバーへアップロードされることもありません。"],
      ["カメラ", "工事写真の撮影に使用します。写真は本アプリ内に保存されます。"],
      ["位置情報", "アプリの使用中にのみ取得し、撮影場所の GPS 座標を写真と透かしに記録するために使用します。座標は端末内にのみ保存され、私たちに送信されることはありません。iOS の「設定」でいつでも位置情報をオフにでき、その場合も撮影は可能です。"],
      ["写真ライブラリ", "ライブラリから写真やロゴ画像を読み込むため、また「撮影後に『写真』にも保存」をオンにしたときに写真を保存するために使用します。選択していない写真を読み取ることはありません。"],
      ["データの保存と削除", "現場、黒板、写真、設定はすべて端末内に保存されます。アプリを削除するとこれらのデータも削除されます。アプリの「設定」から写真の消去やリセットも可能です。バックアップファイルの保存先はご自身で選べます。"],
      ["共有", "写真や PDF がアプリの外に出るのは、ご自身が共有・書き出しを行ったときだけです。iOS の共有シートから、選んだアプリや相手に送られます。"],
      ["App 内課金", "支払いは Apple の App Store が処理します。私たちが支払い情報を受け取ることはありません。"],
      ["メールでのお問い合わせ", "メールをいただいた場合、メールアドレスと内容は返信のためにのみ使用し、ほかの目的に使ったり第三者に提供したりしません。"],
      ["お子さま", "本アプリはお子さまを含め、どなたの個人情報も収集しません。"],
      ["ポリシーの変更", "本ポリシーを変更する場合は、このページを更新し施行日を改めます。"]
    ],
    contact: "ご不明な点は {email} までメールでお問い合わせください。"
  },
  support: {
    title: "サポート・よくある質問",
    intro: "POKE SiteCam で困ったことやご要望があれば、お気軽にメールでお知らせください。",
    contactTitle: "お問い合わせ",
    contact: "{email} までメールをお送りください。アプリの「設定 › お問い合わせ」から送ると、アプリと iOS のバージョンが自動で添えられ、原因の確認に役立ちます。通常、数営業日以内にお返事します。",
    faqTitle: "よくある質問",
    faq: [
      ["機種変更のとき、データを移すには？", "古い端末で「設定 › ファイルにバックアップ」を選び、バックアップを iCloud Drive に保存するか新しい端末に送ります。新しい端末で「設定 › バックアップから復元」を開き、そのファイルを選びます。"],
      ["写真はどこに保存されますか？", "写真はアプリ内に、現場と工種ごとに保存されます。「写真」アプリでも見たい場合は「設定 › 撮影後に『写真』にも保存」をオンにしてください。"],
      ["透かしに座標が表示されません", "iOS の「設定 › POKE SiteCam › 位置情報」で「このAppの使用中のみ許可」を選んでください。"],
      ["機種変更や再インストール後にポップテーマが消えました", "「設定 › 開発者を応援」で「購入を復元」をタップしてください。同じ Apple アカウントで復元できます。"],
      ["言語を変えるには？", "「設定 › 言語」で選んだあと、アプリをいったん終了して開き直してください。"],
      ["使い方ガイドをもう一度見るには？", "「設定 › 機能紹介」から見られます。"]
    ]
  }
},
"ko": {
  nav: { support: "지원", privacy: "개인정보 처리방침" },
  tagline: "한 손으로 찍는 공사 사진 · PDF",
  privacy: {
    title: "개인정보 처리방침",
    updated: "시행일: 2026년 12월 4일",
    intro: "POKE SiteCam(이하 '본 앱')은 ChoPiBird Studio가 개발했습니다. 본 앱은 계정이 필요 없으며, 어떠한 개인정보도 수집하지 않습니다.",
    sections: [
      ["데이터를 수집하지 않습니다", "본 앱에는 광고, 분석·추적 도구, 제3자 SDK가 없습니다. 촬영한 사진과 입력한 내용은 기기에만 저장되며, 저희가 볼 수 없고 어떤 서버에도 업로드되지 않습니다."],
      ["카메라", "공사 사진 촬영에 사용합니다. 사진은 앱 안에 저장됩니다."],
      ["위치", "앱을 사용하는 동안에만 읽어, 촬영 장소의 GPS 좌표를 사진과 워터마크에 기록하는 데 사용합니다. 좌표는 기기에만 저장되며 저희에게 전송되지 않습니다. iOS '설정'에서 언제든 위치 권한을 끌 수 있으며, 꺼도 촬영은 가능합니다."],
      ["사진 보관함", "보관함에서 사진이나 로고 이미지를 가져올 때, 그리고 '촬영 후 사진 앱에도 저장'을 켰을 때 사진을 저장하는 데 사용합니다. 선택하지 않은 사진은 읽지 않습니다."],
      ["데이터 보관과 삭제", "현장, 칠판, 사진, 설정은 모두 기기에 저장됩니다. 앱을 삭제하면 이 데이터도 함께 삭제됩니다. 앱의 '설정'에서 사진 지우기나 초기화도 할 수 있습니다. 백업 파일의 저장 위치는 직접 정합니다."],
      ["공유", "사진이나 PDF는 직접 공유하거나 내보낼 때만 iOS 공유 시트를 통해 선택한 앱이나 상대에게 전달됩니다."],
      ["앱 내 구입", "결제는 Apple App Store가 처리하며, 저희는 결제 정보를 받지 않습니다."],
      ["이메일 문의", "이메일을 보내 주시면 이메일 주소와 내용은 답변에만 사용하며, 다른 용도로 쓰거나 제3자에게 제공하지 않습니다."],
      ["아동", "본 앱은 아동을 포함해 누구의 개인정보도 수집하지 않습니다."],
      ["방침 변경", "본 방침이 변경되면 이 페이지를 업데이트하고 시행일을 수정합니다."]
    ],
    contact: "문의 사항은 {email}로 메일 주세요."
  },
  support: {
    title: "지원 및 자주 묻는 질문",
    intro: "POKE SiteCam 사용 중 문제가 있거나 제안이 있다면 언제든 메일 주세요.",
    contactTitle: "문의하기",
    contact: "{email}로 메일을 보내 주세요. 앱의 '설정 › 문의하기'에서 보내면 앱과 iOS 버전이 자동으로 첨부되어 문제 확인에 도움이 됩니다. 보통 영업일 기준 며칠 안에 답변드립니다.",
    faqTitle: "자주 묻는 질문",
    faq: [
      ["휴대폰을 바꿀 때 데이터는 어떻게 옮기나요?", "기존 휴대폰에서 '설정 › 파일 앱에 백업'으로 백업 파일을 iCloud Drive에 저장하거나 새 휴대폰으로 보내세요. 새 휴대폰에서 '설정 › 백업에서 복원'을 열고 그 파일을 선택하면 됩니다."],
      ["사진은 어디에 저장되나요?", "사진은 앱 안에 현장과 공종별로 저장됩니다. 사진 앱에서도 보려면 '설정 › 촬영 후 사진 앱에도 저장'을 켜세요."],
      ["워터마크에 좌표가 안 보여요", "iOS '설정 › POKE SiteCam › 위치'에서 '앱을 사용하는 동안'을 선택하세요."],
      ["휴대폰을 바꾸거나 재설치했더니 발랄 테마가 사라졌어요", "'설정 › 개발자 후원'에서 '구매 복원'을 누르세요. 같은 Apple 계정이면 되찾을 수 있습니다."],
      ["언어는 어떻게 바꾸나요?", "'설정 › 언어'에서 고른 뒤, 앱을 완전히 닫았다가 다시 여세요."],
      ["사용 안내를 다시 보고 싶어요", "'설정 › 기능 소개'에서 볼 수 있습니다."]
    ]
  }
},
"es": {
  nav: { support: "Soporte", privacy: "Política de privacidad" },
  tagline: "Fotos de obra con una mano",
  privacy: {
    title: "Política de privacidad",
    updated: "Fecha de entrada en vigor: 4 de diciembre de 2026",
    intro: "POKE SiteCam (“la app”) está desarrollada por ChoPiBird Studio. La app no necesita cuenta y no recopila ningún dato personal.",
    sections: [
      ["No recopilamos datos", "La app no tiene anuncios, herramientas de análisis o seguimiento ni SDK de terceros. Las fotos que haces y los datos que introduces se quedan en tu dispositivo. No podemos verlos y nunca se suben a ningún servidor."],
      ["Cámara", "Se usa para hacer fotos de obra. Las fotos se guardan dentro de la app."],
      ["Ubicación", "Solo se lee mientras usas la app, para registrar en la foto y en su marca de agua las coordenadas GPS del lugar de la toma. Las coordenadas se quedan en tu dispositivo y nunca se nos envían. Puedes desactivar el acceso a la ubicación en Ajustes de iOS cuando quieras; la cámara seguirá funcionando."],
      ["Fototeca", "Se usa para importar fotos o logos desde tu fototeca, y para guardar una copia de tus fotos cuando activas “Guardar también en Fotos al tomarla”. Nunca leemos fotos que no hayas elegido."],
      ["Almacenamiento y eliminación de datos", "Las obras, pizarras, fotos y ajustes se guardan en tu dispositivo. Al eliminar la app se eliminan todos estos datos. También puedes borrar las fotos o restablecer la app desde Ajustes. Tú decides dónde guardar las copias de seguridad."],
      ["Compartir", "Las fotos o los PDF solo salen de la app cuando tú los compartes o exportas, mediante la hoja de compartir de iOS, hacia la app o persona que elijas."],
      ["Compras dentro de la app", "Los pagos los gestiona el App Store de Apple. Nunca recibimos tus datos de pago."],
      ["Si nos escribes", "Si nos envías un correo, usamos tu dirección y tu mensaje solo para responderte. No los usamos para nada más ni los compartimos con nadie."],
      ["Menores", "La app no recopila datos personales de nadie, tampoco de menores."],
      ["Cambios en esta política", "Si esta política cambia, actualizaremos esta página y su fecha de entrada en vigor."]
    ],
    contact: "¿Dudas? Escríbenos a {email}."
  },
  support: {
    title: "Soporte y preguntas frecuentes",
    intro: "¿Tienes algún problema con POKE SiteCam o una idea? Nos encantará leerte.",
    contactTitle: "Contáctanos",
    contact: "Escribe a {email}. Si escribes desde Ajustes › Contáctanos en la app, se añaden automáticamente las versiones de la app y de iOS, lo que nos ayuda a revisar el problema. Solemos responder en pocos días laborables.",
    faqTitle: "Preguntas frecuentes",
    faq: [
      ["¿Cómo paso mis datos a un teléfono nuevo?", "En el teléfono antiguo, ve a Ajustes › Copia de seguridad en Archivos y guarda la copia en iCloud Drive o envíala al teléfono nuevo. En el nuevo, ve a Ajustes › Restaurar copia y elige ese archivo."],
      ["¿Dónde se guardan mis fotos?", "Las fotos se guardan en la app, ordenadas por obra y partida. Para verlas también en Fotos, activa Ajustes › Guardar también en Fotos al tomarla."],
      ["La marca de agua no muestra coordenadas", "En Ajustes de iOS › POKE SiteCam › Ubicación, elige “Cuando se use la app”."],
      ["El tema Divertido ha desaparecido tras cambiar de teléfono o reinstalar", "Ve a Ajustes › Apoyar al creador y toca Restaurar compras con la misma cuenta de Apple."],
      ["¿Cómo cambio el idioma?", "Elige el idioma en Ajustes › Idioma, cierra la app desde el selector de apps y vuelve a abrirla."],
      ["¿Cómo vuelvo a ver la guía?", "Ve a Ajustes › Guía."]
    ]
  }
},
"vi": {
  nav: { support: "Hỗ trợ", privacy: "Chính sách quyền riêng tư" },
  tagline: "Chụp ảnh công trình một tay",
  privacy: {
    title: "Chính sách quyền riêng tư",
    updated: "Ngày hiệu lực: 04/12/2026",
    intro: "POKE SiteCam (“ứng dụng”) do ChoPiBird Studio phát triển. Ứng dụng không cần tài khoản và không thu thập bất kỳ dữ liệu cá nhân nào.",
    sections: [
      ["Chúng tôi không thu thập dữ liệu", "Ứng dụng không có quảng cáo, không có công cụ phân tích hay theo dõi, không có SDK của bên thứ ba. Ảnh bạn chụp và nội dung bạn nhập chỉ nằm trên thiết bị của bạn. Chúng tôi không xem được và chúng không bao giờ được tải lên máy chủ nào."],
      ["Máy ảnh", "Dùng để chụp ảnh công trình. Ảnh được lưu trong ứng dụng."],
      ["Vị trí", "Chỉ đọc khi bạn đang dùng ứng dụng, để ghi tọa độ GPS nơi chụp lên ảnh và hình mờ. Tọa độ chỉ lưu trên thiết bị và không bao giờ gửi cho chúng tôi. Bạn có thể tắt quyền vị trí trong Cài đặt iOS bất cứ lúc nào; vẫn chụp ảnh bình thường."],
      ["Thư viện ảnh", "Dùng để nhập ảnh hoặc logo từ thư viện, và để lưu bản sao ảnh khi bạn bật “Đồng thời lưu vào Ảnh sau khi chụp”. Chúng tôi không đọc những ảnh bạn không chọn."],
      ["Lưu trữ và xóa dữ liệu", "Công trình, bảng, ảnh và cài đặt đều lưu trên thiết bị của bạn. Xóa ứng dụng sẽ xóa toàn bộ dữ liệu này. Bạn cũng có thể xóa ảnh hoặc đặt lại ứng dụng trong Cài đặt. Bạn tự chọn nơi lưu tệp sao lưu."],
      ["Chia sẻ", "Ảnh hoặc PDF chỉ rời khỏi ứng dụng khi bạn tự chia sẻ hoặc xuất, qua bảng chia sẻ của iOS, đến ứng dụng hoặc người bạn chọn."],
      ["Mua hàng trong ứng dụng", "Thanh toán do App Store của Apple xử lý. Chúng tôi không nhận thông tin thanh toán của bạn."],
      ["Khi bạn gửi email", "Nếu bạn gửi email, chúng tôi chỉ dùng địa chỉ email và nội dung thư để trả lời bạn, không dùng vào mục đích khác và không chia sẻ cho bất kỳ ai."],
      ["Trẻ em", "Ứng dụng không thu thập dữ liệu cá nhân của bất kỳ ai, kể cả trẻ em."],
      ["Thay đổi chính sách", "Nếu chính sách này thay đổi, chúng tôi sẽ cập nhật trang này và ngày hiệu lực."]
    ],
    contact: "Có thắc mắc? Gửi email cho chúng tôi tại {email}."
  },
  support: {
    title: "Hỗ trợ & Câu hỏi thường gặp",
    intro: "Gặp vấn đề khi dùng POKE SiteCam hoặc có góp ý? Hãy gửi email cho chúng tôi.",
    contactTitle: "Liên hệ",
    contact: "Gửi email đến {email}. Nếu gửi từ Cài đặt › Liên hệ trong ứng dụng, phiên bản ứng dụng và iOS sẽ được tự động đính kèm, giúp chúng tôi kiểm tra nhanh hơn. Chúng tôi thường trả lời trong vài ngày làm việc.",
    faqTitle: "Câu hỏi thường gặp",
    faq: [
      ["Đổi điện thoại thì chuyển dữ liệu thế nào?", "Trên điện thoại cũ, vào Cài đặt › Sao lưu vào Tệp, lưu bản sao lưu vào iCloud Drive hoặc gửi sang điện thoại mới. Trên điện thoại mới, vào Cài đặt › Khôi phục từ bản sao lưu và chọn tệp đó."],
      ["Ảnh được lưu ở đâu?", "Ảnh được lưu trong ứng dụng, sắp xếp theo công trình và hạng mục thi công. Muốn xem cả trong ứng dụng Ảnh, hãy bật Cài đặt › Đồng thời lưu vào Ảnh sau khi chụp."],
      ["Hình mờ không hiện tọa độ", "Vào Cài đặt iOS › POKE SiteCam › Vị trí, chọn “Khi dùng ứng dụng”."],
      ["Đổi điện thoại hoặc cài lại thì mất giao diện Vui nhộn", "Vào Cài đặt › Ủng hộ tác giả và chạm Khôi phục giao dịch mua, dùng cùng tài khoản Apple."],
      ["Đổi ngôn ngữ thế nào?", "Chọn ngôn ngữ trong Cài đặt › Ngôn ngữ, rồi đóng hẳn ứng dụng và mở lại."],
      ["Muốn xem lại hướng dẫn?", "Vào Cài đặt › Giới thiệu tính năng."]
    ]
  }
},
"th": {
  nav: { support: "ช่วยเหลือ", privacy: "นโยบายความเป็นส่วนตัว" },
  tagline: "ถ่ายรูปหน้างานด้วยมือเดียว",
  privacy: {
    title: "นโยบายความเป็นส่วนตัว",
    updated: "มีผลตั้งแต่: 4 ธันวาคม 2026",
    intro: "POKE SiteCam (“แอป”) พัฒนาโดย ChoPiBird Studio แอปนี้ไม่ต้องใช้บัญชี และไม่เก็บข้อมูลส่วนบุคคลใด ๆ",
    sections: [
      ["เราไม่เก็บข้อมูล", "แอปนี้ไม่มีโฆษณา ไม่มีเครื่องมือวิเคราะห์หรือติดตาม และไม่มี SDK ของบุคคลที่สาม รูปที่คุณถ่ายและข้อมูลที่คุณกรอกอยู่ในอุปกรณ์ของคุณเท่านั้น เรามองไม่เห็น และไม่มีการอัปโหลดไปยังเซิร์ฟเวอร์ใด ๆ"],
      ["กล้อง", "ใช้ถ่ายรูปหน้างาน รูปจะเก็บไว้ในแอป"],
      ["ตำแหน่ง", "อ่านเฉพาะขณะใช้แอป เพื่อบันทึกพิกัด GPS ของจุดที่ถ่ายลงบนรูปและลายน้ำ พิกัดเก็บไว้ในอุปกรณ์เท่านั้นและไม่ถูกส่งมาให้เรา คุณปิดสิทธิ์ตำแหน่งได้ทุกเมื่อในการตั้งค่า iOS และยังถ่ายรูปได้ตามปกติ"],
      ["คลังรูปภาพ", "ใช้นำเข้ารูปหรือโลโก้จากคลังรูปภาพ และบันทึกสำเนารูปเมื่อคุณเปิด “บันทึกลงในรูปภาพด้วยหลังถ่าย” เราไม่อ่านรูปที่คุณไม่ได้เลือก"],
      ["การเก็บและลบข้อมูล", "ไซต์งาน กระดาน รูป และการตั้งค่าเก็บไว้ในอุปกรณ์ของคุณ การลบแอปจะลบข้อมูลทั้งหมดนี้ไปด้วย คุณยังล้างรูปหรือรีเซ็ตแอปได้ในการตั้งค่าของแอป ไฟล์สำรองจะอยู่ที่ที่คุณเลือกเก็บ"],
      ["การแชร์", "รูปหรือ PDF จะออกจากแอปก็ต่อเมื่อคุณแชร์หรือส่งออกเอง ผ่านหน้าต่างแชร์ของ iOS ไปยังแอปหรือบุคคลที่คุณเลือก"],
      ["การซื้อภายในแอป", "การชำระเงินดำเนินการโดย App Store ของ Apple เราไม่ได้รับข้อมูลการชำระเงินของคุณ"],
      ["เมื่อคุณส่งอีเมลถึงเรา", "หากคุณส่งอีเมลมา เราจะใช้อีเมลและข้อความของคุณเพื่อตอบกลับเท่านั้น ไม่ใช้เพื่อการอื่น และไม่เปิดเผยให้ผู้ใด"],
      ["เด็ก", "แอปนี้ไม่เก็บข้อมูลส่วนบุคคลของผู้ใด รวมถึงเด็ก"],
      ["การเปลี่ยนแปลงนโยบาย", "หากนโยบายนี้เปลี่ยนแปลง เราจะอัปเดตหน้านี้และวันที่มีผล"]
    ],
    contact: "มีคำถาม? ส่งอีเมลมาที่ {email}"
  },
  support: {
    title: "ช่วยเหลือและคำถามที่พบบ่อย",
    intro: "ใช้ POKE SiteCam แล้วติดปัญหา หรือมีข้อเสนอแนะ ส่งอีเมลมาได้เลย",
    contactTitle: "ติดต่อเรา",
    contact: "ส่งอีเมลมาที่ {email} หากส่งจาก การตั้งค่า › ติดต่อเรา ในแอป ระบบจะแนบเวอร์ชันแอปและ iOS ให้อัตโนมัติ ช่วยให้เราตรวจสอบได้ง่ายขึ้น โดยปกติเราจะตอบภายในไม่กี่วันทำการ",
    faqTitle: "คำถามที่พบบ่อย",
    faq: [
      ["เปลี่ยนมือถือ จะย้ายข้อมูลอย่างไร?", "ที่มือถือเครื่องเก่า ไปที่ การตั้งค่า › สำรองไปที่ไฟล์ แล้วเก็บไฟล์สำรองไว้ใน iCloud Drive หรือส่งไปยังเครื่องใหม่ ที่เครื่องใหม่ ไปที่ การตั้งค่า › กู้คืนจากข้อมูลสำรอง แล้วเลือกไฟล์นั้น"],
      ["รูปเก็บไว้ที่ไหน?", "รูปเก็บไว้ในแอป แยกตามไซต์งานและรายการงาน ถ้าอยากเห็นในแอปรูปภาพด้วย ให้เปิด การตั้งค่า › บันทึกลงในรูปภาพด้วยหลังถ่าย"],
      ["ลายน้ำไม่แสดงพิกัด", "ไปที่ การตั้งค่า iOS › POKE SiteCam › ตำแหน่ง แล้วเลือก “ขณะใช้แอป”"],
      ["เปลี่ยนเครื่องหรือติดตั้งใหม่แล้วธีมสดใสหายไป", "ไปที่ การตั้งค่า › สนับสนุนผู้สร้าง แล้วแตะ กู้คืนการซื้อ โดยใช้บัญชี Apple เดิม"],
      ["เปลี่ยนภาษาอย่างไร?", "เลือกภาษาใน การตั้งค่า › ภาษา แล้วปิดแอปจากตัวสลับแอปและเปิดใหม่"],
      ["อยากดูวิธีใช้อีกครั้ง?", "ไปที่ การตั้งค่า › แนะนำการใช้งาน"]
    ]
  }
},
"id": {
  nav: { support: "Bantuan", privacy: "Kebijakan Privasi" },
  tagline: "Foto Proyek dengan Satu Tangan",
  privacy: {
    title: "Kebijakan Privasi",
    updated: "Berlaku sejak: 4 Desember 2026",
    intro: "POKE SiteCam (“aplikasi”) dikembangkan oleh ChoPiBird Studio. Aplikasi ini tidak memerlukan akun dan tidak mengumpulkan data pribadi apa pun.",
    sections: [
      ["Kami tidak mengumpulkan data", "Aplikasi ini tidak memiliki iklan, alat analitik atau pelacakan, maupun SDK pihak ketiga. Foto yang Anda ambil dan data yang Anda isi hanya tersimpan di perangkat Anda. Kami tidak dapat melihatnya, dan data tersebut tidak pernah diunggah ke server mana pun."],
      ["Kamera", "Digunakan untuk memotret proyek. Foto disimpan di dalam aplikasi."],
      ["Lokasi", "Hanya dibaca saat Anda menggunakan aplikasi, untuk mencatat koordinat GPS lokasi pemotretan pada foto dan tanda airnya. Koordinat hanya tersimpan di perangkat dan tidak pernah dikirim kepada kami. Anda dapat mematikan akses lokasi di Pengaturan iOS kapan saja; kamera tetap berfungsi."],
      ["Perpustakaan foto", "Digunakan untuk mengimpor foto atau logo dari perpustakaan, dan menyimpan salinan foto saat Anda mengaktifkan “Simpan juga ke Foto setelah memotret”. Kami tidak membaca foto yang tidak Anda pilih."],
      ["Penyimpanan dan penghapusan data", "Proyek, papan, foto, dan pengaturan disimpan di perangkat Anda. Menghapus aplikasi akan menghapus semua data ini. Anda juga dapat menghapus foto atau mengatur ulang aplikasi di Pengaturan. Anda sendiri yang menentukan lokasi file cadangan."],
      ["Berbagi", "Foto atau PDF hanya keluar dari aplikasi saat Anda sendiri membagikan atau mengekspornya, melalui lembar berbagi iOS, ke aplikasi atau orang yang Anda pilih."],
      ["Pembelian dalam aplikasi", "Pembayaran diproses oleh App Store milik Apple. Kami tidak pernah menerima informasi pembayaran Anda."],
      ["Saat Anda mengirim email", "Jika Anda mengirim email, kami hanya menggunakan alamat email dan isi pesan Anda untuk membalas. Kami tidak menggunakannya untuk hal lain atau membagikannya kepada siapa pun."],
      ["Anak-anak", "Aplikasi ini tidak mengumpulkan data pribadi siapa pun, termasuk anak-anak."],
      ["Perubahan kebijakan", "Jika kebijakan ini berubah, kami akan memperbarui halaman ini beserta tanggal berlakunya."]
    ],
    contact: "Ada pertanyaan? Kirim email ke {email}."
  },
  support: {
    title: "Bantuan & Tanya Jawab",
    intro: "Ada kendala saat memakai POKE SiteCam, atau punya saran? Silakan kirim email kepada kami.",
    contactTitle: "Hubungi kami",
    contact: "Kirim email ke {email}. Jika dikirim dari Pengaturan › Hubungi kami di aplikasi, versi aplikasi dan iOS akan otomatis disertakan sehingga kami lebih mudah memeriksa masalahnya. Biasanya kami membalas dalam beberapa hari kerja.",
    faqTitle: "Tanya Jawab",
    faq: [
      ["Bagaimana memindahkan data ke ponsel baru?", "Di ponsel lama, buka Pengaturan › Cadangkan ke File, lalu simpan cadangan ke iCloud Drive atau kirim ke ponsel baru. Di ponsel baru, buka Pengaturan › Pulihkan dari cadangan dan pilih file tersebut."],
      ["Di mana foto saya disimpan?", "Foto disimpan di aplikasi, dikelompokkan per proyek dan pekerjaan. Agar juga terlihat di app Foto, aktifkan Pengaturan › Simpan juga ke Foto setelah memotret."],
      ["Tanda air tidak menampilkan koordinat", "Buka Pengaturan iOS › POKE SiteCam › Lokasi, lalu pilih “Saat Menggunakan App”."],
      ["Tema Ceria hilang setelah ganti ponsel atau instal ulang", "Buka Pengaturan › Dukung pembuatnya dan ketuk Pulihkan pembelian dengan Akun Apple yang sama."],
      ["Bagaimana mengganti bahasa?", "Pilih bahasa di Pengaturan › Bahasa, lalu tutup aplikasi dari pengalih aplikasi dan buka kembali."],
      ["Ingin melihat panduan lagi?", "Buka Pengaturan › Panduan."]
    ]
  }
},
"ar": {
  nav: { support: "الدعم", privacy: "سياسة الخصوصية" },
  tagline: "صور المواقع بيد واحدة",
  privacy: {
    title: "سياسة الخصوصية",
    updated: "تاريخ السريان: 4 ديسمبر 2026",
    intro: "تطبيق POKE SiteCam (\"التطبيق\") من تطوير ChoPiBird Studio. لا يحتاج التطبيق إلى حساب، ولا يجمع أي بيانات شخصية.",
    sections: [
      ["لا نجمع أي بيانات", "لا يحتوي التطبيق على إعلانات أو أدوات تحليل أو تتبّع، ولا على أي SDK من طرف ثالث. الصور التي تلتقطها والبيانات التي تُدخلها تبقى على جهازك فقط؛ لا نستطيع رؤيتها، ولا تُرفع إلى أي خادم."],
      ["الكاميرا", "تُستخدم لالتقاط صور موقع العمل. تُحفظ الصور داخل التطبيق."],
      ["الموقع الجغرافي", "يُقرأ فقط أثناء استخدام التطبيق، لتسجيل إحداثيات GPS لمكان التصوير على الصورة وعلامتها المائية. تبقى الإحداثيات على جهازك ولا تُرسل إلينا أبدًا. يمكنك إيقاف إذن الموقع من إعدادات iOS في أي وقت، وتظل الكاميرا تعمل."],
      ["مكتبة الصور", "تُستخدم لاستيراد صور أو شعارات من مكتبتك، ولحفظ نسخة من صورك عند تفعيل \"الحفظ في الصور بعد الالتقاط أيضًا\". لا نقرأ أي صورة لم تخترها."],
      ["حفظ البيانات وحذفها", "تُحفظ المواقع واللوحات والصور والإعدادات على جهازك. حذف التطبيق يحذف كل هذه البيانات. ويمكنك أيضًا مسح الصور أو إعادة ضبط التطبيق من الإعدادات. أنت من يختار مكان حفظ ملفات النسخ الاحتياطي."],
      ["المشاركة", "لا تغادر الصور أو ملفات PDF التطبيق إلا عندما تشاركها أو تصدّرها بنفسك، عبر ورقة المشاركة في iOS، إلى التطبيق أو الشخص الذي تختاره."],
      ["عمليات الشراء داخل التطبيق", "يتولى App Store من Apple معالجة المدفوعات، ولا نتلقى أي معلومات عن الدفع."],
      ["عند مراسلتنا", "إذا راسلتنا بالبريد الإلكتروني، نستخدم عنوانك ورسالتك للرد عليك فقط، ولا نستخدمهما لأي غرض آخر ولا نشاركهما مع أحد."],
      ["الأطفال", "لا يجمع التطبيق بيانات شخصية من أي أحد، بمن في ذلك الأطفال."],
      ["التغييرات على هذه السياسة", "إذا تغيّرت هذه السياسة، سنحدّث هذه الصفحة وتاريخ سريانها."]
    ],
    contact: "لديك سؤال؟ راسلنا على {email}."
  },
  support: {
    title: "الدعم والأسئلة الشائعة",
    intro: "هل تواجه مشكلة في POKE SiteCam أو لديك اقتراح؟ يسعدنا أن تراسلنا.",
    contactTitle: "اتصل بنا",
    contact: "راسلنا على {email}. إذا أرسلت من الإعدادات › اتصل بنا داخل التطبيق، يُضاف إصدار التطبيق وإصدار iOS تلقائيًا، مما يساعدنا على فحص المشكلة. نرد عادةً خلال أيام عمل قليلة.",
    faqTitle: "الأسئلة الشائعة",
    faq: [
      ["كيف أنقل بياناتي إلى هاتف جديد؟", "على الهاتف القديم، افتح الإعدادات › نسخ احتياطي إلى الملفات واحفظ النسخة في iCloud Drive أو أرسلها إلى الهاتف الجديد. على الهاتف الجديد، افتح الإعدادات › استعادة من نسخة احتياطية واختر ذلك الملف."],
      ["أين تُحفظ صوري؟", "تُحفظ الصور داخل التطبيق، مرتبة حسب الموقع وبند العمل. لتظهر أيضًا في تطبيق الصور، فعّل الإعدادات › الحفظ في الصور بعد الالتقاط أيضًا."],
      ["العلامة المائية لا تُظهر الإحداثيات", "افتح إعدادات iOS › POKE SiteCam › الموقع، واختر \"أثناء استخدام التطبيق\"."],
      ["اختفت سمة مرح بعد تغيير الهاتف أو إعادة التثبيت", "افتح الإعدادات › ادعم المطوّر واضغط استعادة المشتريات باستخدام حساب Apple نفسه."],
      ["كيف أغيّر اللغة؟", "اختر اللغة من الإعدادات › اللغة، ثم أغلق التطبيق من مبدّل التطبيقات وافتحه من جديد."],
      ["أريد مشاهدة الشرح مرة أخرى", "افتح الإعدادات › جولة تعريفية."]
    ]
  }
}
};
