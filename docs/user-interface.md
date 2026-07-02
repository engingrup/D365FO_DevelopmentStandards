# User Interface

## Form
* İsimlendirmelerini İngilizce ve "PascalCase" formatında yazın.
* "Label" özelliğini tanımlarken normal bir cümle gibi sadece ilk kelimenin ilk harfini büyük yazın.
* Microsoft Form Template ve Design Pattern'lerinden faydalanmayı mutlaka değerlendirin ve uygulayın.
* Tüm geri alınamaz işlemlerden önce kullanıcıdan dialog ile onay isteyin.

## Form DataSource
* Extension isimlendirmelerini şu formatta kullanın: `Classes\{FormFullName}Form_{DatasourceFullName}DS_ENG_Extension`
* Örnek: `Classes\PurchTableForm_PurchTableDS_ENG_Extension`
* Attibute kullanımı: `[ExtensionOf(formDataSourceStr(PurchEditLines, PurchParmUpdate))]`

## Form Datasource Field
* Extension isimlendirmelerini şu formatta kullanın: `Classes\{FormFullName}Form_{DatasourceFullName}DS_{FieldName}_ENG_Extension`
* Örnek: `Classes\LedgerJournalTransDailyForm_LedgerJournalTransDS_AccountAgreementId_ENG_Extension`
* Attribute kullanımı: `[ExtensionOf(formDataFieldStr(PurchEditLines, PurchParmUpdate, CheckCreditMax))]`

## Form Control
* Extension isimlendirmelerini şu formatta kullanın: `Classes\{FormFullName}Form_{ControlFullName}Ctrl_ENG_Extension`
* Örnek: `Classes\LedgerJournalTransDailyForm_AccountAgreementId_ENG_Extension`
* Attribute kullanımı: `[ExtensionOf(formControlStr(PurchEditLines, CheckCreditMax))]`
