(function () {
  const CONTACT_EMAIL = 'madebycodelab@gmail.com';
  const STORAGE_KEY = 'visinoo_legal_lang';

  const UI = {
    en: {
      brandSub: 'Legal & Privacy',
      navHome: 'Overview',
      navPrivacy: 'Privacy Policy',
      navTerms: 'Terms of Use',
      navKvkk: 'Data Protection (KVKK / GDPR)',
      navSubscription: 'Subscriptions',
      hubBadge: 'Local & Private · Zero Accounts',
      hubTitle: 'Visinoo Legal Center',
      hubDesc:
        'Everything about how Visinoo protects your privacy, keeps your vision boards solely on your device, and handles optional Visinoo Pro subscriptions.',
      readMore: 'Read document →',
      lastUpdated: 'Last updated',
      contactTitle: 'Questions or Support?',
      contactSub: 'Reach our support team directly by email.',
      contactCta: CONTACT_EMAIL,
      footerCopy: '© 2026 Visinoo. Local-first vision boards.',
    },
    tr: {
      brandSub: 'Yasal & Gizlilik',
      navHome: 'Genel Bakış',
      navPrivacy: 'Gizlilik Politikası',
      navTerms: 'Kullanım Koşulları',
      navKvkk: 'KVKK Aydınlatma Metni',
      navSubscription: 'Abonelik Koşulları',
      hubBadge: 'Yerel & Gizli · Hesap Gerektirmez',
      hubTitle: 'Visinoo Yasal Merkezi',
      hubDesc:
        'Visinoo’nun gizliliğini nasıl koruduğu, vizyon panolarını yalnızca cihazında nasıl sakladığı ve isteğe bağlı Visinoo Pro aboneliklerinin tüm koşulları.',
      readMore: 'Metni incele →',
      lastUpdated: 'Son güncelleme',
      contactTitle: 'Soruların veya Destek Talebin mi Var?',
      contactSub: 'Destek ekibimize doğrudan e-posta ile ulaşabilirsin.',
      contactCta: CONTACT_EMAIL,
      footerCopy: '© 2026 Visinoo. Tamamen yerel vizyon panoları.',
    },
  };

  const DOCS = {
    en: {
      privacy: {
        href: 'privacy.html',
        badge: 'Privacy',
        title: 'Privacy Policy',
        lastUpdated: 'December 19, 2026',
        summary:
          'Visinoo requires no account. Your boards, photos, and notes stay solely on your device, with zero ads or third-party trackers.',
        sections: [
          {
            heading: '1. Overview',
            paragraphs: [
              'Visinoo ("the App") is a local-first mobile vision board application that works without user accounts or sign-ins. We respect your privacy and only process the minimal technical data strictly necessary to operate subscriptions.',
            ],
          },
          {
            heading: '2. Data Stored Locally on Your Device',
            paragraphs: [
              'All creative content you make inside Visinoo is stored exclusively in your device’s local storage (SQLite database and local app file directory) and is never uploaded to our servers:',
            ],
            bullets: [
              'Vision boards, titles, canvas tones, paper patterns, and layout configurations',
              'Photos, text blocks, notes, and sticker placements on your boards',
              'App preferences such as language, default canvas ratio, and auto-save',
              'Optional local backup (JSON) files exported at your request',
            ],
          },
          {
            heading: '3. Device Permissions',
            paragraphs: [
              'Visinoo requests permissions only when you actively use the related feature:',
            ],
            bullets: [
              'Photo Library & Camera: Used solely to add photos you choose or capture onto your board and to save exported boards to your photo library. Your photos never leave your device.',
              'Local Notifications: Used solely to schedule an on-device Sunday reminder if you enable "Calm weekly reminder" in Settings.',
            ],
          },
          {
            heading: '4. Subscription Verification Data',
            paragraphs: [
              'When you purchase Visinoo Pro, payment and billing are handled entirely by Apple App Store or Google Play. We never receive or store your payment card details.',
              'To verify and restore active subscriptions securely, our verification server stores only an anonymous randomly generated device identifier (device_id), platform (iOS/Android), product ID, store transaction ID, subscription status, and expiration timestamp. This record is not linked to your name, email, or vision boards.',
            ],
          },
          {
            heading: '5. Third-Party Services & Tracking',
            paragraphs: [
              'Visinoo contains no advertising SDKs, behavioral tracking, IDFA collection, or third-party analytics. The only external communication is subscription receipt validation with Apple Inc. (App Store) or Google LLC (Google Play).',
            ],
          },
          {
            heading: '6. Data Retention & Deletion',
            paragraphs: [
              'You can delete any board inside the App at any time. Uninstalling Visinoo automatically deletes all local data stored on your device. For inquiries regarding anonymous subscription records, please contact us.',
            ],
          },
          {
            heading: '7. Children’s Privacy',
            paragraphs: [
              'Visinoo does not knowingly collect personal data from children under 13.',
            ],
          },
          {
            heading: '8. Contact',
            paragraphs: [
              'If you have questions about this Privacy Policy, contact us at ' + CONTACT_EMAIL + '.',
            ],
          },
        ],
      },
      terms: {
        href: 'terms.html',
        badge: 'EULA & Terms',
        title: 'Terms of Use (EULA)',
        lastUpdated: 'December 19, 2026',
        summary:
          'By downloading or using Visinoo, you agree to the following license and terms of use.',
        sections: [
          {
            heading: '1. Scope of Service',
            paragraphs: [
              'Visinoo is an on-device mobile application for creating personal vision boards, photo collages, and notes. The App is licensed for personal, non-commercial use.',
            ],
          },
          {
            heading: '2. License & Intellectual Property',
            paragraphs: [
              'All rights in Visinoo’s design, source code, brand, logo, original stickers/tapes, and UI elements belong to the developer. Copying, reverse engineering, or redistributing the App is prohibited.',
            ],
          },
          {
            heading: '3. User Content',
            paragraphs: [
              'You retain full ownership and responsibility for all photos, notes, and content you place on your boards. You agree not to infringe third-party copyrights or applicable laws.',
            ],
          },
          {
            heading: '4. Local Storage & Backups',
            paragraphs: [
              'Visinoo does not provide cloud sync; all boards reside on your device. We recommend periodically using "Back up boards to file" in Settings to prevent data loss if you reset or change devices.',
            ],
          },
          {
            heading: '5. Free & Pro Features',
            paragraphs: [
              'Visinoo provides core features for free (up to 2 boards and standard stickers/layouts). Unlimited boards, exclusive sticker packs, editorial layouts, photo frames, paper textures, and watermark-free high-resolution exports require an active Visinoo Pro subscription.',
            ],
          },
          {
            heading: '6. Disclaimer of Liability',
            paragraphs: [
              'The App is provided "as is". To the fullest extent permitted by law, the developer is not liable for local data loss resulting from device failure, OS updates, or app deletion.',
            ],
          },
          {
            heading: '7. Updates & Contact',
            paragraphs: [
              'We may update these Terms from time to time. The latest version is always available on this page and inside the App. Contact: ' + CONTACT_EMAIL + '.',
            ],
          },
        ],
      },
      kvkk: {
        href: 'kvkk.html',
        badge: 'KVKK & GDPR',
        title: 'Data Protection Notice (KVKK & GDPR)',
        lastUpdated: 'December 19, 2026',
        summary:
          'Information notice regarding data processing under Turkish Law No. 6698 (KVKK) and applicable data protection regulations (GDPR).',
        sections: [
          {
            heading: '1. Data Controller',
            paragraphs: [
              'The data controller for the Visinoo application is the Visinoo developer team. Contact email: ' + CONTACT_EMAIL + '.',
            ],
          },
          {
            heading: '2. Categories of Data Processed',
            paragraphs: [
              'Visinoo does not require an account and does not collect your name, email, phone number, or location. All vision boards and photos remain solely on your device.',
              'Only if you subscribe to Visinoo Pro do we process the following anonymous technical records:',
            ],
            bullets: [
              'Randomly generated anonymous device identifier (UUID / device_id)',
              'Operating system platform (iOS or Android)',
              'Subscription product identifier, store transaction reference, status, and expiration date',
            ],
          },
          {
            heading: '3. Purpose & Legal Basis',
            paragraphs: [
              'These technical records are processed strictly for contract performance (delivering and verifying your active Pro subscription) and legitimate interest (preventing fraudulent receipts) under KVKK Art. 5/2(c)-(f) and GDPR Art. 6(1)(b)-(f).',
            ],
          },
          {
            heading: '4. Data Transfers',
            paragraphs: [
              'Your boards and photos are never transferred. For subscription validation only, technical receipt verification communicates with Apple Inc. (App Store) or Google LLC (Google Play).',
            ],
          },
          {
            heading: '5. Your Rights',
            paragraphs: [
              'Under KVKK Art. 11 and GDPR, you have the right to request information about whether your data is processed, request correction or deletion where applicable, and object to unlawful processing.',
              'To exercise your rights, email ' + CONTACT_EMAIL + '. Requests are answered within 30 days.',
            ],
          },
        ],
      },
      subscription: {
        href: 'subscription.html',
        badge: 'In-App Purchases',
        title: 'Subscription & Purchase Terms',
        lastUpdated: 'December 19, 2026',
        summary:
          'Details on Visinoo Pro auto-renewable subscriptions, billing, cancellation, restoration, and refunds.',
        sections: [
          {
            heading: '1. Subscription Plans',
            paragraphs: [
              'Visinoo Pro offers two auto-renewable subscription plans (exact localized pricing is shown on the purchase screen by Apple App Store or Google Play):',
            ],
            bullets: [
              'Visinoo Pro Monthly (visinoo_pro_monthly): Auto-renews monthly ($2.99 / month; Turkey ₺59.99 / month). No free trial.',
              'Visinoo Pro Yearly (visinoo_pro_yearly): Auto-renews annually ($19.99 / year; Turkey ₺349.99 / year). No free trial.',
            ],
          },
          {
            heading: '2. Payment & Auto-Renewal',
            paragraphs: [
              'Payment is charged to your Apple ID (App Store) or Google Play account upon confirmation of purchase.',
              'Subscriptions automatically renew unless canceled at least 24 hours before the end of the current billing period. Your account will be charged for renewal within 24 hours prior to the end of the current period.',
            ],
          },
          {
            heading: '3. Managing & Canceling Subscriptions',
            paragraphs: [
              'You may manage or cancel your subscription at any time in your store account settings. Cancellation takes effect at the end of the current billing cycle:',
            ],
            bullets: [
              'iOS (App Store): Settings > [Your Name] > Subscriptions > Visinoo.',
              'Android (Google Play): Google Play Store > Profile icon > Payments & subscriptions > Subscriptions > Visinoo.',
            ],
          },
          {
            heading: '4. Restoring Purchases',
            paragraphs: [
              'If you reinstall the App or switch devices under the same store account, tap "Restore Purchases" on the Visinoo Pro screen to restore your active subscription at no additional cost.',
            ],
          },
          {
            heading: '5. Refunds',
            paragraphs: [
              'All billing and refunds are managed solely by Apple App Store or Google Play. To request a refund, please submit a request directly through Apple (reportaproblem.apple.com) or Google Play Help in accordance with their refund policies.',
            ],
          },
          {
            heading: '6. Price Changes',
            paragraphs: [
              'If subscription pricing changes in the future, Apple App Store or Google Play will notify you in advance so you can cancel before the new price takes effect.',
            ],
          },
        ],
      },
    },

    tr: {
      privacy: {
        href: 'privacy.html',
        badge: 'Gizlilik',
        title: 'Gizlilik Politikası',
        lastUpdated: '19 Aralık 2026',
        summary:
          'Visinoo hesap gerektirmez. Panoların, fotoğrafların ve notların yalnızca kendi cihazında saklanır; reklam veya üçüncü taraf takip aracı içermez.',
        sections: [
          {
            heading: '1. Genel Bakış',
            paragraphs: [
              'Visinoo ("Uygulama"), kullanıcıların hesap oluşturmadan tamamen yerel olarak vizyon panoları tasarlamasını sağlayan bir mobil uygulamadır. Gizliliğinize saygı duyar ve yalnızca uygulamanın çalışması için teknik olarak zorunlu minimum veriyi işleriz.',
            ],
          },
          {
            heading: '2. Cihazınızda Saklanan Veriler',
            paragraphs: [
              'Uygulama içinde oluşturduğunuz tüm içerikler yalnızca kendi cihazınızın yerel depolama alanında (SQLite veritabanı ve yerel dosya sistemi) tutulur ve sunucularımıza gönderilmez:',
            ],
            bullets: [
              'Vizyon panoları, pano başlıkları, arka plan tonları, kâğıt dokuları ve yerleşim düzenleri',
              'Panolarınıza eklediğiniz fotoğraflar, metinler, notlar ve çıkartma yerleşimleri',
              'Dil seçimi, varsayılan tuval oranı ve otomatik kayıt gibi uygulama tercihleri',
              'Kendi isteğinizle oluşturduğunuz yerel yedek (JSON) dosyaları',
            ],
          },
          {
            heading: '3. Cihaz İzinleri',
            paragraphs: [
              'Visinoo yalnızca ilgili özelliği kullandığınızda aşağıdaki izinleri ister:',
            ],
            bullets: [
              'Fotoğraf Galerisi ve Kamera: Yalnızca seçtiğiniz veya çektiğiniz fotoğrafları panonuza eklemek ve oluşturduğunuz panoyu galerinize kaydetmek için kullanılır. Fotoğraflarınız cihaz dışına aktarılmaz.',
              'Yerel Bildirimler: Yalnızca Ayarlar ekranından "Haftalık sakin hatırlatıcı" seçeneğini açtığınızda cihaz içinde yerel bildirim zamanlamak için kullanılır.',
            ],
          },
          {
            heading: '4. Abonelik Doğrulama Verileri',
            paragraphs: [
              'Visinoo Pro aboneliği satın aldığınızda, ödemeniz tamamen Apple App Store veya Google Play tarafından işlenir; kart veya ödeme bilgilerinize erişmeyiz.',
              'Abonelik durumunuzun güvenli biçimde doğrulanması ve geri yüklenmesi amacıyla yalnızca cihazda rastgele üretilen anonim bir cihaz kimliği (device_id), platform bilgisi (iOS/Android), ürün kimliği, mağaza işlem numarası, abonelik durumu ve bitiş tarihi doğrulama sunucumuzda saklanır. Bu kayıt adınız, e-postanız veya panolarınızla eşleştirilmez.',
            ],
          },
          {
            heading: '5. Üçüncü Taraf Hizmetler ve Takip',
            paragraphs: [
              'Visinoo içerisinde reklam ağı, davranışsal takip (tracking), IDFA/reklam kimliği toplama veya üçüncü taraf analitik SDK’sı bulunmaz. Yalnızca uygulama içi abonelik doğrulaması kapsamında Apple Inc. ve Google LLC mağaza servisleriyle iletişim kurulur.',
            ],
          },
          {
            heading: '6. Veri Saklama ve Silme',
            paragraphs: [
              'Cihazınızdaki panoları uygulama içinden dilediğiniz zaman silebilirsiniz. Uygulamayı cihazınızdan kaldırdığınızda tüm yerel veriler otomatik olarak silinir. Anonim abonelik doğrulama kayıtlarınızla ilgili talepleriniz için bizimle iletişime geçebilirsiniz.',
            ],
          },
          {
            heading: '7. Çocukların Gizliliği',
            paragraphs: [
              'Uygulama 13 yaşın altındaki çocuklardan bilerek kişisel veri toplamaz.',
            ],
          },
          {
            heading: '8. İletişim',
            paragraphs: [
              'Gizlilik politikamızla ilgili sorularınız için ' + CONTACT_EMAIL + ' adresinden bize ulaşabilirsiniz.',
            ],
          },
        ],
      },
      terms: {
        href: 'terms.html',
        badge: 'EULA & Koşullar',
        title: 'Kullanım Koşulları',
        lastUpdated: '19 Aralık 2026',
        summary:
          'Visinoo uygulamasını indirerek veya kullanarak aşağıda yer alan kullanım ve lisans koşullarını kabul etmiş sayılırsınız.',
        sections: [
          {
            heading: '1. Hizmetin Kapsamı',
            paragraphs: [
              'Visinoo, kişisel vizyon panoları, fotoğraf kolajları ve notlar oluşturmanıza olanak tanıyan, cihaz içi çalışan bir mobil uygulamadır. Uygulama kişisel ve ticari olmayan kullanım için lisanslanmıştır.',
            ],
          },
          {
            heading: '2. Kullanım Lisansı ve Fikri Mülkiyet',
            paragraphs: [
              'Visinoo’nun tasarımı, kaynak kodları, markası, logosu, özgün çıkartma/bant grafikleri ve arayüz bileşenleri üzerindeki tüm fikri mülkiyet hakları geliştiriciye aittir. Uygulamanın kopyalanması, tersine mühendisliğe tabi tutulması veya izinsiz dağıtılması yasaktır.',
            ],
          },
          {
            heading: '3. Kullanıcı İçerikleri ve Sorumluluk',
            paragraphs: [
              'Panolarınıza eklediğiniz tüm fotoğraf, metin ve görsellerin mülkiyeti ve hukuki sorumluluğu tamamen size aittir. Üçüncü kişilerin telif hakkını, gizliliğini veya yürürlükteki yasaları ihlal eden içerikler oluşturmaktan kullanıcı sorumludur.',
            ],
          },
          {
            heading: '4. Yerel Veri ve Yedekleme Sorumluluğu',
            paragraphs: [
              'Visinoo bulut senkronizasyonu sunmaz; tüm panolarınız cihazınızda saklanır. Cihaz kaybı, arıza veya uygulamanın silinmesi durumunda oluşabilecek veri kayıplarını önlemek için Ayarlar ekranındaki "Panoları dosya olarak yedekle" özelliğini düzenli olarak kullanmanız önerilir.',
            ],
          },
          {
            heading: '5. Ücretsiz ve Pro Özellikler',
            paragraphs: [
              'Visinoo temel özellikleri ücretsiz olarak sunar (en fazla 2 pano ve standart çıkartma/düzen seçenekleri). Sınırsız pano, özel çıkartma paketleri, fotoğraf çerçeveleri, kâğıt dokuları, editoryal düzenler ve filigransız yüksek çözünürlüklü dışa aktarma özellikleri Visinoo Pro aboneliği ile açılır.',
            ],
          },
          {
            heading: '6. Sorumluluğun Sınırlandırılması',
            paragraphs: [
              'Uygulama "olduğu gibi" sunulmaktadır. Yürürlükteki mevzuatın izin verdiği ölçüde, cihaz arızası, işletim sistemi güncellemeleri veya kullanıcı kaynaklı veri kayıplarından geliştirici sorumlu tutulamaz.',
            ],
          },
          {
            heading: '7. Değişiklikler ve İletişim',
            paragraphs: [
              'Bu koşullar zaman zaman güncellenebilir. Güncel metin her zaman bu sayfada ve uygulama içinde erişilebilir olacaktır. İletişim: ' + CONTACT_EMAIL + '.',
            ],
          },
        ],
      },
      kvkk: {
        href: 'kvkk.html',
        badge: '6698 Sayılı KVKK',
        title: 'KVKK Aydınlatma Metni',
        lastUpdated: '19 Aralık 2026',
        summary:
          '6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) uyarınca Visinoo kullanıcılarının kişisel verilerinin işlenmesine ilişkin aydınlatma metnidir.',
        sections: [
          {
            heading: '1. Veri Sorumlusu',
            paragraphs: [
              '6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) kapsamında veri sorumlusu, Visinoo uygulamasının geliştiricisidir. İletişim: ' + CONTACT_EMAIL + '.',
            ],
          },
          {
            heading: '2. İşlenen Kişisel Veriler',
            paragraphs: [
              'Visinoo hesap oluşturma gerektirmez; ad, soyad, e-posta, telefon veya konum verisi toplamaz. Panolarınız, fotoğraflarınız ve notlarınız yalnızca kendi cihazınızda saklanır.',
              'Yalnızca Visinoo Pro aboneliği kullanmanız durumunda aşağıdaki teknik işlem kayıtları işlenir:',
            ],
            bullets: [
              'Cihazda rastgele üretilen anonim cihaz kimliği (UUID / device_id)',
              'İşletim sistemi platform bilgisi (iOS veya Android)',
              'Abonelik ürün kimliği, mağaza işlem referansı, abonelik durumu ve bitiş tarihi',
            ],
          },
          {
            heading: '3. Kişisel Verilerin İşlenme Amaçları ve Hukuki Sebepleri',
            paragraphs: [
              'Yukarıda belirtilen teknik veriler, KVKK’nın 5. maddesinin 2. fıkrasının (c) bendi ("Bir sözleşmenin kurulması veya ifasıyla doğrudan doğruya ilgili olması") ve (f) bendi ("Veri sorumlusunun meşru menfaatleri") hukuki sebeplerine dayanılarak aşağıdaki amaçlarla işlenir:',
            ],
            bullets: [
              'Uygulama içi satın alma ve abonelik makbuzlarının Apple App Store ve Google Play üzerinden doğrulanması',
              'Abonelik yenileme, iptal, süre dolumu ve geri yükleme (Restore) işlemlerinin yürütülmesi',
              'Hileli veya yetkisiz abonelik kullanımının önlenmesi',
            ],
          },
          {
            heading: '4. Kişisel Verilerin Aktarılması',
            paragraphs: [
              'Panolarınız ve fotoğraflarınız hiçbir üçüncü tarafa aktarılmaz. Yalnızca abonelik doğrulama sürecinde ilgili uygulama mağazası sağlayıcıları olan Apple Inc. (App Store) veya Google LLC (Google Play) sistemleriyle teknik doğrulama iletişimi kurulur. Ödeme ve faturalandırma işlemleri doğrudan ilgili mağaza tarafından yürütülür.',
            ],
          },
          {
            heading: '5. Toplama Yöntemi ve Saklama Süresi',
            paragraphs: [
              'Teknik abonelik doğrulama verileri, uygulama içi satın alma veya geri yükleme işlemi başlattığınızda elektronik ortamda otomatik olarak toplanır ve abonelik hizmetinin sunulması ile yasal yükümlülüklerin yerine getirilmesi için gerekli süre boyunca saklanır.',
            ],
          },
          {
            heading: '6. KVKK Madde 11 Kapsamındaki Haklarınız',
            paragraphs: [
              'KVKK’nın 11. maddesi uyarınca veri sorumlusuna başvurarak aşağıdaki haklara sahipsiniz:',
            ],
            bullets: [
              'Kişisel verilerinizin işlenip işlenmediğini öğrenme ve işlenmişse buna ilişkin bilgi talep etme',
              'İşlenme amacını ve bunların amacına uygun kullanılıp kullanılmadığını öğrenme',
              'Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme',
              'Eksik veya yanlış işlenmiş olması hâlinde düzeltilmesini ve şartları oluştuğunda silinmesini/yok edilmesini isteme',
              'Kanuna aykırı işleme sebebiyle zarara uğramanız hâlinde zararın giderilmesini talep etme',
            ],
          },
          {
            heading: '7. Başvuru Yöntemi',
            paragraphs: [
              'KVKK kapsamındaki taleplerinizi ' + CONTACT_EMAIL + ' adresine e-posta göndererek iletebilirsiniz. Başvurularınız en geç 30 gün içinde ücretsiz olarak yanıtlanır.',
            ],
          },
        ],
      },
      subscription: {
        href: 'subscription.html',
        badge: 'Uygulama İçi Satın Alma',
        title: 'Abonelik ve Satın Alma Koşulları',
        lastUpdated: '19 Aralık 2026',
        summary:
          'Visinoo Pro otomatik yenilenen abonelik paketleri, faturalandırma, iptal ve geri yükleme kurallarını içerir.',
        sections: [
          {
            heading: '1. Abonelik Paketleri',
            paragraphs: [
              'Visinoo Pro iki adet otomatik yenilenen abonelik seçeneği sunar (güncel yerel fiyatlar satın alma ekranında Apple App Store veya Google Play tarafından gösterilir):',
            ],
            bullets: [
              'Visinoo Pro Aylık (visinoo_pro_monthly): Aylık otomatik yenilenen abonelik (Türkiye başlangıç fiyatı ₺59,99 / ay; global $2.99 / ay). Ücretsiz deneme süresi bulunmaz.',
              'Visinoo Pro Yıllık (visinoo_pro_yearly): Yıllık otomatik yenilenen abonelik (Türkiye başlangıç fiyatı ₺349,99 / yıl; global $19.99 / yıl). Ücretsiz deneme süresi bulunmaz.',
            ],
          },
          {
            heading: '2. Ödeme ve Otomatik Yenileme',
            paragraphs: [
              'Satın alma onaylandığında ücret, Apple ID (App Store) veya Google Play hesabınızdan tahsil edilir.',
              'Aboneliğiniz, mevcut fatura döneminin bitiminden en az 24 saat önce iptal edilmediği sürece otomatik olarak yenilenir. Yenileme ücreti, mevcut dönemin bitiminden önceki 24 saat içinde mağaza hesabınızdan tahsil edilir.',
            ],
          },
          {
            heading: '3. İptal ve Abonelik Yönetimi',
            paragraphs: [
              'Aboneliğinizi dilediğiniz zaman ek ücret ödemeden iptal edebilirsiniz. İptal işlemi mevcut fatura döneminin sonunda geçerli olur ve dönem sonuna kadar Pro özelliklerini kullanmaya devam edersiniz:',
            ],
            bullets: [
              'iOS (Apple App Store): Ayarlar > [Adınız] > Abonelikler > Visinoo yolunu izleyin.',
              'Android (Google Play): Google Play Store > Profil simgesi > Ödemeler ve abonelikler > Abonelikler > Visinoo yolunu izleyin.',
            ],
          },
          {
            heading: '4. Satın Alımları Geri Yükleme',
            paragraphs: [
              'Uygulamayı yeniden yüklediğinizde veya aynı mağaza hesabıyla farklı bir cihaza geçtiğinizde, Visinoo Pro ekranındaki "Satın Alımları Geri Yükle" butonuna dokunarak aktif aboneliğinizi ücretsiz olarak geri yükleyebilirsiniz.',
            ],
          },
          {
            heading: '5. İade Politikası',
            paragraphs: [
              'Tüm ödemeler doğrudan Apple App Store veya Google Play altyapısı üzerinden işlendiği için geliştirici doğrudan ücret iadesi gerçekleştiremez. İade talepleri, ilgili mağazanın (Apple Report a Problem veya Google Play Yardım) iade politikalarına uygun olarak doğrudan mağaza üzerinden yapılır.',
            ],
          },
          {
            heading: '6. Fiyat Değişiklikleri',
            paragraphs: [
              'Abonelik fiyatlarında değişiklik olması durumunda Apple App Store veya Google Play tarafından önceden bilgilendirilirsiniz ve değişiklik yürürlüğe girmeden önce aboneliğinizi iptal etme hakkına sahipsiniz.',
            ],
          },
        ],
      },
    },
  };

  function getInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get('lang');
    if (paramLang === 'tr' || paramLang === 'en') {
      try {
        localStorage.setItem(STORAGE_KEY, paramLang);
      } catch {
        // ignore storage errors
      }
      return paramLang;
    }
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'tr' || saved === 'en') return saved;
    } catch {
      // ignore storage errors
    }
    return 'en';
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function renderPage(lang) {
    const pageType = document.body.dataset.page || 'hub';
    const ui = UI[lang];
    const docs = DOCS[lang];

    document.documentElement.lang = lang;

    // Header & Nav text
    const brandSub = document.getElementById('brand-sub');
    if (brandSub) brandSub.textContent = ui.brandSub;

    const navMap = {
      hub: ui.navHome,
      privacy: ui.navPrivacy,
      terms: ui.navTerms,
      kvkk: ui.navKvkk,
      subscription: ui.navSubscription,
    };

    document.querySelectorAll('[data-nav-key]').forEach((link) => {
      const key = link.getAttribute('data-nav-key');
      if (key && navMap[key]) {
        link.textContent = navMap[key];
      }
    });

    // Language toggle state
    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      const target = btn.getAttribute('data-lang-btn');
      btn.setAttribute('aria-pressed', target === lang ? 'true' : 'false');
    });

    const main = document.getElementById('legal-root');
    if (!main) return;
    main.innerHTML = '';

    if (pageType === 'hub') {
      document.title = 'Visinoo — ' + ui.hubTitle;

      const hero = el('section', 'hero-card');
      const logoFrame = el('div', 'hero-logo-frame');
      const img = document.createElement('img');
      img.src = 'visinoo-logo.png';
      img.alt = 'Visinoo logo';
      logoFrame.appendChild(img);

      hero.appendChild(logoFrame);
      hero.appendChild(el('span', 'badge', ui.hubBadge));
      hero.appendChild(el('h1', 'hero-title', ui.hubTitle));
      hero.appendChild(el('p', 'hero-desc', ui.hubDesc));
      main.appendChild(hero);

      const grid = el('section', 'hub-grid');
      ['privacy', 'terms', 'kvkk', 'subscription'].forEach((key) => {
        const doc = docs[key];
        const card = el('a', 'hub-card');
        card.href = doc.href;

        const top = el('div', 'hub-card-top');
        const badge = el('span', key === 'subscription' ? 'badge badge-butter' : 'badge', doc.badge);
        badge.style.alignSelf = 'flex-start';
        top.appendChild(badge);
        top.appendChild(el('h2', '', doc.title));
        top.appendChild(el('p', '', doc.summary));

        card.appendChild(top);
        card.appendChild(el('span', 'hub-card-cta', ui.readMore));
        grid.appendChild(card);
      });
      main.appendChild(grid);
    } else if (docs[pageType]) {
      const doc = docs[pageType];
      document.title = 'Visinoo — ' + doc.title;

      const summaryCard = el('section', 'doc-summary-card');
      const metaRow = el('div', 'doc-meta-row');
      metaRow.appendChild(el('span', 'badge', doc.badge));
      metaRow.appendChild(
        el('span', 'doc-updated', ui.lastUpdated + ': ' + doc.lastUpdated)
      );
      summaryCard.appendChild(metaRow);
      summaryCard.appendChild(el('h1', 'doc-title', doc.title));
      summaryCard.appendChild(el('p', 'doc-summary', doc.summary));
      main.appendChild(summaryCard);

      doc.sections.forEach((sec) => {
        const card = el('section', 'section-card');
        card.appendChild(el('h2', '', sec.heading));
        sec.paragraphs.forEach((p) => card.appendChild(el('p', '', p)));
        if (sec.bullets && sec.bullets.length > 0) {
          const ul = el('ul', 'section-list');
          sec.bullets.forEach((b) => ul.appendChild(el('li', '', b)));
          card.appendChild(ul);
        }
        main.appendChild(card);
      });
    }

    // Contact card
    const contact = el('section', 'contact-card');
    const contactText = el('div');
    contactText.appendChild(el('h2', 'contact-card-title', ui.contactTitle));
    contactText.appendChild(el('p', 'contact-card-sub', ui.contactSub));
    contact.appendChild(contactText);

    const mailBtn = el('a', 'primary-btn', ui.contactCta);
    mailBtn.href = 'mailto:' + CONTACT_EMAIL;
    contact.appendChild(mailBtn);
    main.appendChild(contact);

    // Footer
    const footerCopy = document.getElementById('footer-copy');
    if (footerCopy) footerCopy.textContent = ui.footerCopy;
  }

  document.addEventListener('DOMContentLoaded', () => {
    let currentLang = getInitialLang();
    renderPage(currentLang);

    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextLang = btn.getAttribute('data-lang-btn');
        if (nextLang === 'en' || nextLang === 'tr') {
          currentLang = nextLang;
          try {
            localStorage.setItem(STORAGE_KEY, nextLang);
          } catch {
            // ignore storage errors
          }
          renderPage(currentLang);
        }
      });
    });
  });
})();
