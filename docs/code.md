# Coding Standards

## Class
* Sınıf isimlendirmelerini `PascalCase` formatında yazın.
* İsimlendirmelerde anlamsız kısaltmalardan kaçının ve işlevi açıkça belirtin.
* Clean Code ve SOLID prensiplerine uygun, esnek, okunabilir ve sürdürülebilir bir yapı benimseyin.
* Event Handler class'ları için her zaman `_EventHandler` suffix'ini kullanın.
* Chain of Command (CoC) class'ları için her zaman `_Extension` suffix'ini kullanın.
* Event Handler ve Chain of Command (CoC) metotlarını aynı class içerisine yazmayın.
* Standart class'ları extend ederken prefix yerine infix kullanın (Örn: `CustTable_ENG_Extension`).
* Extension class isimlendirmelerinde, ilgili nesnenin `Table` veya `Form` olduğunu belirtin (Örn: `CustTableForm_ENG_Extension`).
* Base class’a bağlı derived class isimlendirmelerinde veya bir grup olarak değerlendirilebilecek çoklu class tanımlarında, ayrıştırıcı olarak alt çizgi (_) kullanın (Örn: `BaseClassName_Process01`).
* Toplu işlerin (batch) tamamında standart olarak SysOperation Framework kullanın. RunBaseBatch Framework'ünü yeni geliştirmelerde tercih etmeyin.

## Method
* Metot isimlendirmelerini `camelCase` formatında yazın.
* Metot isimlerini daima bir eylem (fiil) ile başlatın (Örn: `calculateTotalAmount`).
* Metotlardaki parametre isimlerini `camelCase` formatında yazın ve alt çizgi (_) ile başlatın (Örn: `_customerAccount`).
* İsimlendirmelerde anlamsız kısaltmalardan kaçının.
* Her metoda yalnızca tek bir sorumluluk verin.
* Metot içeriklerini mümkün olduğunca kısa ve öz tutun.
* Karmaşık kısımları alt metotlara bölerek okunaklı hale getirin.
* Parametre kontrollerini metodun başında yapın ve geçersiz durumlarda erken çıkış (guard clauses) ile akışı sonlandırın. Normal işlem akışında ise metodun sonunda tek bir `return` noktası bırakın.
* İlkel veri tipli metot parametrelerinin değerlerini doğrudan değiştirmeyin. Bunun yerine metot içerisindeki bir değişkene değeri aktararak iş mantığınızı geliştirin.
* Set-Based performansını bozmamak için zorunda kalmadıkça temel tablo metotlarını (`insert`, `update`, `delete`) ezmeyin.
* Kullanıcıdan alınan verileri iş kurallarınıza göre mutlaka doğrulayın ve gerekiyorsa normalize edin.
* Metot içerisinde yapılan düzenlemeler için eklenen yorum satırlarında standart bir format kullanın ve kodun ne yaptığını değil, neden yapıldığını açıklayın (Format: `//YYYYMMDD DevAlias #WorkId Desc`).
* Geliştirilen yardımcı metotların genel kullanım için oluşturulmuş class'lara eklenip eklenmeyeceğini göz önünde bulundurarak yeniden kullanılabilirliğini değerlendirin.
* Metot imzalarındaki erişim belirleyicilerini (private, protected, public) ihtiyacı karşılayacak en kısıtlayıcı seviyede tanımlayın.
* Boolean gibi mantıksal metot dönüş değerlerinde mümkün olduğunca pozitif isimlendirme mantığı kullanın.

## Variable
* Değişken isimlendirmelerini `camelCase` formatında yazın.
* Anlamsız kısaltmalardan kaçının ve işlevi açıkça belirtin.
* Değişkenleri, kod içerisinde ilk kullanıldıkları satıra en yakın yerde tanımlayın.
* Boolean gibi mantıksal veri tipine sahip değişken adlarını is, has, can veya should gibi öneklerle başlatın (Örn: `isProcessed`).
* Boolean değişkenlerde mümkün olduğunca pozitif isimlendirme mantığı kullanın.

## Conditional Statements
* İç içe geçmiş karmaşık `if-else` bloklarından (if-else hell) kaçının. Kodun bağlamına göre `switch-case`, erken çıkış (guard clauses) yapıları, metotlara ayırma veya davranışın tipe göre değiştiği durumlarda polimorfizm gibi yapıları tercih edin.

## Loop
* Döngü içerisinde kullanılan değişkenleri ve table buffer gibi yapıları döngü başında temizlediğinizden emin olun.
* İç içe `while select` kullanmaktan kaçının. İlişkili verileri okumak için join, exists join veya uygun set-based sorgular kullanarak N+1 problemini önleyin.

## Select Statement
* `Select` sorgularında tüm alanları seçmek yerine, yalnızca ihtiyaç duyulan tablo alanlarını seçin.
* Veritabanı çağrılarını asgari düzeyde tutun ve toplu işler için Set-Based operatörleri (`insert_recordset`, `update_recordset`, `delete_from`) kullanın.
* Sadece tek bir kayıt döneceğinden emin olduğunuz `select` sorgularında daima `firstOnly` anahtar kelimesini kullanın.
* İlişkili tablolarda varlık kontrolü için `exists join` veya `notexists join` kullanın. Ancak tek bir tabloda kaydın varlığını kontrol ediyorsanız, `select firstonly RecId from TableName` şeklinde sadece RecId alanını çekerek performansı optimize edin.

## Transaction
* Transaction'ı her zaman aynı metot içerisinde başlatıp sonlandırın (`ttsBegin` / `ttsCommit`).
* Transaction kapsamını mümkün olan en kısa sürede tamamlanacak şekilde tasarlayın.
* Transaction kapsamını call stack akışında mutlaka bir `try-catch` bloğu içerisinde çalıştırın.
* Transaction devam ederken kullanıcıdan veri bekleyen diyalog kutularını veya duraksatıcı durumları asla tetiklemeyin.
* Gereksiz iç içe ttsBegin / ttsCommit bloklarından kaçının. X++'ta iç içe transaction blokları bağımsız transaction veya savepoint oluşturmaz. Tüm değişiklikler ancak en dıştaki transaction başarıyla tamamlandığında kalıcı hale gelir. 
* Transaction sınırlarını mümkün olduğunca iş sürecinin bütünlüğünü sağlayacak seviyede belirleyin. 
* Yeniden kullanılabilir ve bağımsız çağrılabilen `public` metotların kendi transaction kapsamlarını yönetmesi sağlayın.

## Exception
* Hata yönetimi gereken durumlarda `try-catch-finally` yapısını kullanın ve her hata tipi için ayrı catch bloğu tanımlayarak exception yönetimini detaylandırın.
* Hata ve uyarı mesajları için `Label` kullanmaya çalışın.
* Olası hatalara karşı `Retry` ve `Rollback` mekanizmalarını tasarlayın.
* Transaction’ın geri alınması gereken hata durumlarında, akışı sonlandırmak ve rollback davranışını tetiklemek için `throw` anahtar kelimesini kullanın.
* Transaction içerisindeki try-catch bloklarında exception yakalama davranışına dikkat edin. X++’ta transaction içinde oluşan çoğu hata, aynı transaction kapsamındaki iç catch bloğu tarafından yakalanmaz. Transaction otomatik olarak iptal edilir ve hata, transaction dışındaki en yakın uygun catch bloğuna aktarılır. `UpdateConflict` ve `DuplicateKeyException` gibi concurrency/key hataları için ise transaction içinde yalnızca açık tip belirtilmiş catch (Exception::UpdateConflict) veya catch (Exception::DuplicateKeyException) blokları kullanılmalıdır. Genel catch {} bloğu bu hataları transaction içinde yakalayamaz.
