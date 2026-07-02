# Data Model

## Table
* Tüm tablo isimlendirmelerini İngilizce ve "PascalCase" formatında yazın (Örn: `ENGCustomerHistory`).
* Standart tablolar için yalnızca tek bir extension oluşturmaya çalışın. Bu, geliştiricinin nesne üzerindeki tüm özelleştirmeleri görmesini ve anlamasını sağlar.
* Tablolara ait "Label" özelliğini tanımlarken normal bir cümle gibi sadece ilk kelimenin ilk harfini büyük yazın (Örn: `Customer history table`).
* Tablolara ait "Cache Lookup" ve "Table Group" değerlerini amaca uygun olarak mutlaka seçin.
* Tablolara ait "Clustered Index", "Primary Index", "Alternate Key/Replacement Key" alanlarının doğruluğunu kontrol edin.
* Yeni oluşturulan tablolarda ve önemli sistem tablolarında "Created By", "Created Date Time", "Modified By" ve "Modified Date Time" özelliklerini açın.
* İlişkili tablolarda "Delete Action" atamalarını ihtiyaca yönelik olarak tanımlayın.
* Sonradan kayıt eklenebilecek lookup tipi alanlar için Enum tanımlamak yerine "Reference Table" oluşturun.

## Table Field
* Alan isimlendirmelerini İngilizce ve "PascalCase" formatında yazın.
* Prefix bilgisi zaten bulunan özel (custom) bir tablonun altındaki alanları isimlendirirken aynı prefix’i tekrar kullanmayın.
* Standart tablolara eklenen tüm yeni alanlarda, veri tipi ne olursa olsun mutlaka prefix kullanın (Örn: `CustTable.ENGLoyaltyScore`).
* İmkan olan her durumda tablo alanları için EDT kullanın.
* Başka tablolarda Foreign Key olarak kullanılacak her alan için EDT tanımlayın ve ilgili "Reference Table" bağlantısını yapın. Tüm tablo ilişkilerini EDT üzerinden kurmaya çalışın.
* Tablo alanlarının zorunlu olup olmayacağını, sonradan değiştirilebilir olup olmayacağını, uzunluk değerlerini iş gereksinimlerine göre değerlendirin.
* Dış sistemlerden gelecek ID, kod gibi alanların uzunluk değerlerini geniş kapsamda değerlendirin. Numeric alanlar için Int64, String alanlar için ise en az 38 karakter uzunluk tanımlayın.
* Mantıksal tablo alanlarında pozitif veya negatif mantık kullanımını, alanın varsayılan değeri ve iş kuralının varsayılan çalışma davranışına göre belirleyin.

## Table Display Method
* İsimlendirmelerini İngilizce ve "camelCase" formatında yazın.
* Formlarda kullanılan display ve edit metotlarını mümkün olduğunca Form yerine Table veya Table Extension seviyesinde tanımlayın.
* Display metotları önbelleğe almak için control üzerindeki "Cache Data Method" özelliğini uygun şekilde kullanın veya table display/edit metodu üzerinde `[SysClientCacheDataMethodAttribute(true)]` niteliğini tanımlayın.
* Form veya Form DataSource seviyesinde yazılan display/edit metotlarının standart table method cache mekanizmasıyla cache’lenemeyeceğini ve özellikle liste/grid formlarında performans sorunlarına yol açabileceğini unutmayın.

## Indexes
* İsimlendirmelerini "PascalCase" formatında yazın ve daima "Idx" suffix'i ile bitirin (Örn: `StatusIdx`).
* Index ihtiyaçlarını değerlendirin ve gelecek sorguları öngörerek uygun indeksleri (gerektiğinde "Included Column" ile) oluşturun.
* Bir tabloya index tanımlamadan önce mevcut index'lerin yeni tanımlayacağınız index ile olası benzerliğini kontrol edin.

## Extended Data Types (EDT) & Enums
* İsimlendirmelerini İngilizce ve "PascalCase" formatında yazın.
* "Label" özelliğini tanımlarken normal bir cümle gibi sadece ilk kelimenin ilk harfini büyük yazın.
