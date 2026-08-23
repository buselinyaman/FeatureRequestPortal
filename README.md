Feature Request Portal

Türkçe | English 

1) Proje Hakkında

Bu projede kullanıcıların yeni özellik talepleri oluşturabildiği, diğer
kullanıcıların bu taleplere oy verebildiği ve yorum yapabildiği bir
Feature Request Portal geliştirdim. Admin kullanıcıların ise taleplerin
durumunu değiştirebildiği ve gerektiğinde soft-delete ile silebildiği
bir yönetim akışı oluşturdum.

Yeni oluşturduğum Feature Request kayıtlarını otomatik olarak Pending
durumunda başlatıyorum. Anonymous kullanıcıların yalnızca Approved
durumundaki kayıtları görebilmesini sağladım. Login olmuş kullanıcılar
yeni talep oluşturabiliyor, yorum ekleyebiliyor ve her Feature Request
için yalnızca bir kez oy verebiliyor.

2) Kullandığım Teknolojiler

- ABP Framework
- ASP.NET Core MVC / Razor Pages
- Entity Framework Core
- PostgreSQL
- .NET 10
- HTML
- CSS
- JavaScript
- DataTables Library

3) Projede Gerçekleştirdiğim Temel Özellikler

- Feature Request kayıtları Title, Vote Count ve Status bilgileriyle
listelendi.

- Liste ekranında server-side pagination kullanıldı ve her sayfada sabit
15 kayıt gösterildi.

- Liste ilk açıldığında en son oluşturulan Feature Request’in en üstte
gelmesi için CreationTime DESC sıralaması kullanıldı.

- Vote Count başlığına tıklandığında en çok oy alan kayıtların üstte
gelmesi sağlandı. İkinci tıklamada bu sıralama kaldırılıp tekrar
varsayılan CreationTime DESC sıralamasına dönüldü.

- Status alanına göre filtreleme eklendi ve status filtresi ile Vote
Count sıralamasının birlikte çalışması sağlandı.

- Title alanına tıklayarak ilgili Feature Request’in detay sayfasına
gidilebilmesi sağlandı.

- Login olmuş kullanıcıların yeni Feature Request oluşturabilmesi ve
yeni kayıtların otomatik Pending status ile kaydedilmesi sağlandı.

- Anonymous kullanıcıların Feature Requests sayfasına erişebilmesi, aynı
zamanda sadece Approved kayıtları ve bunların detaylarını
görebilmesi sağlandı.

- Anonymous kullanıcılar için create, vote, comment ve admin işlemleri
kapatıldı.

- Login olmuş kullanıcıların detay sayfasından oy verebilmesi ve aynı
Feature Request’e ikinci kez oy verememesi sağlandı.

- Duplicate vote kontrolü domain tarafında yapıldı ve veritabanında
FeatureRequestId + CreatorId unique index ile ayrıca korundu.

- Yeni bir Vote eklendiğinde VoteCount değerinin otomatik olarak
artırılması sağlandı.

- Login olmuş kullanıcıların Feature Request detay sayfasından yorum
ekleyebilmesi sağlandı.

- Yorumlar kullanıcı adı, oluşturulma tarihi ve yorum metni ile detay
sayfasında gösterildi.

- Admin kullanıcının Feature Request status değerini değiştirebilmesi
sağlandı.

- Admin kullanıcının Feature Request’i soft-delete ile silebilmesi
eklendi ve silinen kaydın veritabanında IsDeleted = true olarak
kalması sağlandı.

- Feature Requests sayfasına path yazmadan ulaşabilmek için uygulamanın
ana menüsüne Feature Requests bağlantısı eklendi.

4) Kullanıcı Rolleri ve Erişim

- Anonymous User

Anonymous kullanıcılar yalnızca Approved durumundaki Feature Request
kayıtlarını listeleyebilir ve bu kayıtların detaylarını
görüntüleyebilir. Yeni Feature Request oluşturma, oy verme, yorum
ekleme, status değiştirme ve silme yetkileri yoktur.

- Authenticated User

Login olmuş kullanıcılar yeni Feature Request oluşturabilir, Feature
Request detaylarını görüntüleyebilir ve status filtresini kullanabilir.
Feature Request’lere yorum ekleyebilir ve her Feature Request için
yalnızca bir kez oy verebilir. Status değiştirme ve silme yetkileri
yoktur.

- Admin User

Admin kullanıcılar Feature Request kayıtlarını görüntüleyebilir ve
yönetebilir. Feature Request’in status değerini değiştirme ve Feature
Request’i soft-delete ile silme yetkileri vardır. Admin işlemleri
backend tarafında permission kontrolleriyle korunmaktadır.

5) Mimari Yapı ve Aldığım Kararlar

Projeyi ABP Framework’ün katmanlı yapısına göre geliştirdim. Domain
katmanında entity’leri ve domain kurallarını, Application katmanında use
case’leri, DTO dönüşümlerini ve UI/API ile domain arasındaki akışı,
EntityFrameworkCore katmanında PostgreSQL erişimini ve entity
ilişkilerini, Web katmanında ise MVC/Razor Pages arayüzünü yönettim.

FeatureRequest’i Aggregate Root olarak kullandım. Vote ve Comment’i ayrı
tablolarda tutmama rağmen bunları bağımsız aggregate’ler olarak değil,
FeatureRequest’in child entity’leri olarak oluşturdum. Bu nedenle Vote
ve Comment işlemlerini mümkün olduğunca FeatureRequest üzerinden
yürüttüm.

Başta AddDefaultRepositories(includeAllEntities: true) kullanılıyordu.
Bu ayarın child entity’ler için de repository sağladığını öğrendikten
sonra Vote ve Comment’e doğrudan repository üzerinden erişmenin
FeatureRequest içerisindeki business rule’ları bypass edebilmesine izin
verebileceğini düşündüm. Bu nedenle AddDefaultRepositories()
kullanarak repository erişimini Aggregate Root ile sınırlandırdım.

FeatureRequest detaylarını alırken Votes ve Comments navigation
property’lerini birlikte yükleyebilmek için DefaultWithDetailsFunc
tanımladım. Böylece detay sorgularında child entity’ler ihtiyaç
olduğunda Aggregate Root ile birlikte yüklenebiliyor.

DTO’ları entity’lerin birebir kopyası olarak kullanmak yerine use case’e
göre ayırmaya çalıştım. Liste, detay, create ve update işlemlerinin
ihtiyaç duyduğu veriler farklı olduğu için bu işlemlerde farklı DTO’lar
kullanmanın daha anlaşılır ve temiz bir yapı oluşturduğunu gördüm.

6) Kurulum ve Çalıştırma

Projeyi ilk kez indiren biri aşağıdaki adımları sırasıyla uygulayarak
projeyi çalıştırabilir.

6.1) Gerekli Programlar

Projeyi çalıştırmadan önce bilgisayarda aşağıdaki araçların kurulu
olması gerekiyor.

- .NET 10 SDK
- PostgreSQL
- Git
- Visual Studio veya başka bir .NET uyumlu IDE

---------------------------------------

Kurulu .NET sürümünü kontrol etmek için

dotnet --version

Git kurulumunu kontrol etmek için

git --version

6.2) Repository’yi Bilgisayara Alma

Önce terminal veya PowerShell açılır ve repository klonlanır.

git clone https://github.com/buselinyaman/FeatureRequestPortal.git

Daha sonra proje ana klasörüne geçilir.

cd FeatureRequestPortal

6.3) PostgreSQL’i Hazırlama

PostgreSQL servisinin çalıştığından emin olun. Yerel PostgreSQL
kurulumundaki Host, Port, Username ve Password bilgilerine ihtiyacımız
olacak. Projenin migration işlemleri DbMigrator üzerinden uygulanacağı
için connection string’in PostgreSQL sunucusuna doğru şekilde bağlanması
gerekiyor.

6.4) Connection String Ayarları

Yerel PostgreSQL bağlantı bilgileri aşağıdaki iki dosyada ayarlanır.

src/FeatureRequestPortal.DbMigrator/appsettings.json

src/FeatureRequestPortal.Web/appsettings.json

Her iki dosyadaki Default connection string içinde Host, Port, Database,
Username ve Password değerlerini kendi PostgreSQL kurulumunuza göre
düzenleyin. Özellikle veritabanı parolası gibi hassas bilgileri public
repository’ye commit etmemeye dikkat edin.

Host=localhost;Port=5432;Database=<database-name>;Username=<username>;Password=<password>

6.5) NuGet Paketlerini Yükleme ve Build Alma

Projenin ana klasöründeyken önce bağımlılıklarını restore edin.

dotnet restore

Daha sonra tüm solution’ı derleyin.

dotnet build

Build sonunda Error sayısının 0 olması gerekiyor. Warning bulunması
uygulamanın derlenmesini engellemeyebilir. Ancak bir Error varsa
DbMigrator veya Web projesini çalıştırmadan önce bu hatayı çözmek
gerekiyor.

6.6) Veritabanını Oluşturma ve Migration’ları Uygulama

Connection string’i ayarladıktan sonra DbMigrator projesini
çalıştırıyoruz. Bu proje mevcut migration’ları PostgreSQL veritabanına
uyguluyor ve uygulamanın ihtiyaç duyduğu başlangıç verilerini
oluşturuyor.

dotnet run --project src/FeatureRequestPortal.DbMigrator

Komut başarılı tamamlandıktan sonra PostgreSQL tarafında FeatureRequest,
Vote ve Comment tabloları dahil uygulamanın tablolarının oluştuğunu
kontrol etmeliyiz.

6.7) Web Uygulamasını Çalıştırma

DbMigrator tamamlandıktan sonra proje ana klasöründen Web projesini
çalıştırın.

dotnet run --project src/FeatureRequestPortal.Web

Uygulama başladığında terminalde localhost adresi gösteriliyor. Bu
adresi tarayıcıda açarak uygulamaya erişiyoruz. Visual Studio
kullanıyorsak Web projesini startup project olarak seçip IDE üzerinden
de çalıştırabiliriz.

6.8) İlk Çalıştırmadan Sonra Kontrol Edilmesi Gereken Noktalar

Ana menüde Feature Requests bağlantısının göründüğünü kontrol edin.

Login olmadan Feature Requests sayfasını açıp yalnızca Approved
kayıtların geldiğini kontrol edin.

Login olduktan sonra New Feature Request butonunun ve Status
filtresinin göründüğünü kontrol edin.

Yeni bir Feature Request oluşturup kaydın Pending status ile
geldiğini kontrol edin.

Normal kullanıcı ile bir yorum ekleyin ve oy verin.

Aynı kullanıcı ile aynı Feature Request’e ikinci kez oy vermeyi
deneyin. Böylece duplicate vote’un engellendiğini kontrol edin.

Admin kullanıcı ile status değiştirip soft-delete işlemini test
edin.

Liste ekranında pagination, status filter ve Vote Count sıralamasını
kontrol edin.

7) Varsayımlarım ve Ek Tasarım Kararlarım

Anonymous kullanıcı zaten yalnızca Approved kayıtları görebildiği için
Status filtresini anonymous kullanıcıya göstermedim.

Liste ekranında kullanıcıya page size seçtirmedim. Case her sayfada 15
kayıt istediği için page length değerini sabit tuttum.

Vote ve Comment child entity olduğu için bunlara bağımsız repository
üzerinden işlem yapmak yerine FeatureRequest Aggregate Root üzerinden
ilerledim.

Duplicate vote’u yalnızca UI kontrolüne bırakmadım. Domain kontrolüne
ek olarak veritabanında composite unique index kullandım.

Case’in temel gereksinimlerinin dışındaki UI özelleştirmelerini
sınırlı tuttum ve önceliği işlevsel gereksinimlerin doğru çalışmasına
verdim.

8) Zorlandığım Noktalar

- ABP Framework’ün yapısına alışmak:

Bu proje ABP Framework ile geliştirdiğim ilk projeydi. Klasik MVC’ye
daha alışkın olduğum için ABP’nin benim yerime sağladığı yapıların ilk
başta nereden geldiğini anlamakta zorlandım. Örneğin repository
sınıflarını tek tek oluşturmadım. ABP bunları convention’ları üzerinden
sağladı. Auditing ve permission gibi bazı altyapılar da hazır geliyordu.
İlk başta arka planda birbirine bağlı çok sayıda dosya olduğu için bu
dosyalar arasındaki ilişkiyi kurmak zor geldi. Proje ilerledikçe yapıya
alıştım ve aslında bu hazır özelliklerin birçok tekrar eden işi ortadan
kaldırdığını fark ettim.

- DTO yapısını doğru kurmak:

Kaç DTO oluşturmam gerektiği ve hangi use case’in hangi DTO’yu
kullanması gerektiği konusunda başta kafam karıştı. Liste, detay, create
ve update işlemleri aynı entity ile ilgili olsa da hepsinin aynı veriye
ihtiyacı olmadığını zamanla daha iyi anladım. Bu yüzden bazı DTO’ları
ekledim, bazılarını ayırdım ve bazı alanları daha sonra değiştirdim.
Özellikle tek bir DTO’yu büyütmek mi yoksa iki farklı DTO’ya ayırmak mı
gerektiğine karar vermek benim için önemli bir öğrenme noktası oldu.

- Application ve Domain katmanlarının sorumluluklarını ayırmak:

Klasik MVC’de service layer içerisinde birçok işlemi birlikte yapmaya
alışkındım. ABP’de ise Application Service, Domain Manager ve Aggregate
Root gibi farklı yapılarla karşılaştım. Bir işlemin UI ile veri
alışverişi yapan bir use case mi yoksa domain’e ait bir kural mı
olduğunu ayırt edip doğru katmana koymak başlangıçta zor oldu. Proje
ilerledikçe Application katmanının UI/API ile domain arasındaki akışı
yönettiğini, domain kurallarının ise Domain tarafında kalması
gerektiğini daha net oturttum.

- FeatureRequestManager kullanımını anlamak:

FeatureRequestManager benim için yeni bir yaklaşımdı. Başta Application
Service varken neden ayrıca Manager’a ihtiyaç duyduğumu anlamakta
zorlandım. Daha sonra entity’nin kendi metotlarıyla çözemediğim ve
domain seviyesinde başka kontroller veya repository erişimleri
gerektiren işlemleri Domain Manager içerisinde tutmanın katmanları daha
temiz ayırdığını anladım.

- Aggregate Root ve child entity ilişkisini anlamak:

Vote ve Comment ayrı tablolarda ve ayrı entity’ler olduğu için
başlangıçta bunların ayrı repository’lerle yönetilmesi bana normal
geliyordu. Fakat bunların FeatureRequest’in child entity’leri olduğunu
ve business rule’ların Aggregate Root üzerinden korunması gerektiğini
öğrendim. includeAllEntities: true kullanımını kaldırmamız bu konuyu
benim için daha anlaşılır hale getirdi.

- Admin, normal kullanıcı ve anonymous kullanıcıyı ayırmak:

Login olmuş olmak ile admin yetkisine sahip olmak arasındaki farkı hem
UI hem backend tarafında doğru kurmak dikkat gerektirdi. Normal
kullanıcının vote ve comment yapabilmesi, admin’in status update ve
delete yapabilmesi, anonymous kullanıcının ise yalnızca Approved
kayıtları görebilmesi gerekiyordu. Ayrıca sadece butonu gizlemenin
yetkilendirme olmadığını ve backend tarafında da permission kontrolü
yapmam gerektiğini burada daha net öğrendim.

- UI ve JavaScript tarafında hata ayıklamak:

Backend tarafı benim için genel olarak UI tarafına göre daha kolay
ilerledi. C# tarafında birçok hata build sırasında açık şekilde karşıma
çıkıyordu. JavaScript tarafında ise bazen tek bir virgül veya küçük bir
syntax hatası olduğunda uygulamayı yine çalıştırabiliyordum fakat
eklemek istediğim özellik ekranda görünmüyordu. Hatanın JavaScript’ten
mi, Razor tarafındaki elementten mi yoksa tablo ayarlarından mı
geldiğini bulmak daha zor olduğu için UI tarafında daha fazla deneme
yaptım.

- Listeleme ve Vote Count sıralamasını ayarlamak:

Liste ilk açıldığında en yeni kaydın üstte gelmesini, Vote Count’a ilk
tıklamada en çok oy alanların üstte görünmesini ve tekrar tıklandığında
varsayılan sıralamaya dönmesini istedim. JavaScript tarafındaki tablo
davranışı ile backend tarafındaki sıralamayı birlikte yönetmek
beklediğimden daha zor oldu. Bu özellik için birkaç farklı yaklaşım
denedim ve bazı değişiklikleri geri alıp yeniden düzenledim.

9) Öğrendiklerim

- ABP’nin hazır sunduğu yapıların değerini anlamak:

Başta kodunu kendim yazmadığım repository, auditing veya permission gibi
yapıların nereden geldiğini takip etmek zor geldi. ABP’ye alıştıktan
sonra bunların aslında geliştirme süresini ciddi şekilde kısalttığını
gördüm. Klasik MVC’de ayrıca kurmam gereken bazı altyapıları burada
hazır kullanabildiğim için özellikle 7-10 günlük bir projede birkaç
günlük geliştirme yükünün ortadan kalkabildiğini düşünüyorum.

- DTO’ları use case’e göre tasarlamak:

Bir entity için tek bir DTO oluşturup her yerde kullanmanın her zaman
doğru olmadığını öğrendim. Liste ekranının, detay ekranının, create
işleminin ve update işleminin farklı ihtiyaçları olabiliyor. Artık
DTO’yu entity’nin kopyası gibi değil, ilgili use case’in ihtiyaç duyduğu
veriyi taşıyan bir yapı olarak düşünmem gerektiğini daha iyi anlıyorum.

- Application Service ile Domain arasındaki farkı anlamak:

Application Service’in UI/API ile domain arasındaki use case akışını
yönettiğini öğrendim. UI’dan veri almak, authorization kontrolü yapmak,
domain işlemini çağırmak ve sonucu DTO olarak geri vermek gibi işler
Application katmanında anlamlı geliyor. Entity’nin kendi durumuyla
ilgili değişmez kuralları ise Domain tarafında tutmanın daha doğru
olduğunu gördüm.

- Domain Manager’ın ne zaman gerekli olduğunu anlamak:

Her business logic için Manager yazmam gerekmediğini öğrendim. Bir kural
tek bir Aggregate Root’un kendi state’i ile çözülebiliyorsa entity
içerisinde kalabiliyor. Fakat domain seviyesinde birden fazla nesne,
repository veya kontrol birlikte gerekiyorsa Domain Manager kullanmanın
daha doğru bir çözüm olabildiğini öğrendim.

- Aggregate Root’un neden önemli olduğunu anlamak:

Aggregate Root’un sadece child entity’leri içinde tutan bir ana entity
olmadığını öğrendim. Aggregate içerisindeki değişiklikleri tek bir
kontrollü noktadan yapmak business rule’ların korunmasını sağlıyor. Vote
ve Comment işlemlerini FeatureRequest üzerinden yürütürken bunun neden
önemli olduğunu uygulamalı olarak gördüm.

- Her entity için repository gerekmediğini öğrenmek:

Başta ayrı tablo ve entity varsa ayrı repository de olması gerektiğini
düşünüyordum. ABP’nin repository yapısını incelerken child entity’ler
için bağımsız repository açmanın her zaman gerekli olmadığını öğrendim.
Repository erişimini domain tasarımına göre sınırlandırmanın business
rule’ların bypass edilmesini önlemeye yardımcı olduğunu gördüm.

- UI’da gizlemek ile authorization’ın aynı şey olmadığını öğrenmek:

Bir butonun ekranda görünmemesinin kullanıcının o işlemi yapamayacağı
anlamına gelmediğini öğrendim. UI tarafındaki görünürlük kullanıcı
deneyimi için önemli olsa da gerçek güvenlik kontrolünü backend
tarafında permission/authorization ile yapmam gerektiğini uyguladım.

- ABP auditing ve soft-delete özelliklerini kullanmak:

CreatorId, CreationTime, LastModifierId ve LastModificationTime gibi
alanları manuel yönetmem gerekmediğini, ABP’nin auditing base class’ları
üzerinden bunları sağladığını öğrendim. Soft-delete tarafında da kayıt
ekrandan kaybolsa bile veritabanında IsDeleted = true olarak
tutulduğunu kontrol ederek framework’ün data filter davranışını daha iyi
anladım.

- Frontend ve backend’i birlikte düşünmek:

Pagination, filtering ve sorting gibi özelliklerin yalnızca JavaScript
veya yalnızca C# tarafında çözülmediğini öğrendim. Frontend’in
gönderdiği bilgiler ile backend sorgusunun birlikte doğru çalışması
gerekiyor. Vote Count sıralamasında bu iki tarafı birlikte debug etmek
bana bu akışı daha iyi öğretti.

- JavaScript debugging konusunda daha dikkatli olmak:

JavaScript tarafında küçük bir hatanın her zaman uygulamayı tamamen
durdurmadığını gördüm. Bu yüzden browser console, network istekleri ve
ekrandaki davranışı birlikte kontrol etmenin önemli olduğunu öğrendim.
Backend build başarılı olsa bile frontend tarafında ayrı bir hata
olabileceğini artık daha erken kontrol ediyorum.

10) Ekran Görüntüleri

Anonymous Feature Request listesi

Yalnızca Approved kayıtların göründüğü ekran.

<figure>
<img src="screenshots/anonymous-feature-request-list.png"
alt="Anonymous Feature Request listesi" />
<figcaption aria-hidden="true">Anonymous Feature Request
listesi</figcaption>
</figure>
------------------------------------------------------------
Authenticated kullanıcı liste ekranı

New Feature Request butonu, Status filtresi ve liste.

<figure>
<img src="screenshots/authenticated-feature-request-list.png"
alt="Authenticated kullanıcı liste ekranı" />
<figcaption aria-hidden="true">Authenticated kullanıcı liste
ekranı</figcaption>
</figure>
------------------------------------------------------------

New Feature Request modalı

Title ve Description alanları.

<figure>
<img src="screenshots/new-feature-request-modal.png"
alt="New Feature Request modalı" />
<figcaption aria-hidden="true">New Feature Request modalı</figcaption>
</figure>
------------------------------------------------------------

Normal kullanıcı Details ekranı

Başlık, açıklama, Vote Count, Vote butonu ve Comment alanı. Yorumların
kullanıcı adı, tarih ve yorum metni ile gösterildiği bölüm.

<figure>
<img src="screenshots/user-details-and-comments.png"
alt="Normal kullanıcı Details ekranı" />
<figcaption aria-hidden="true">Normal kullanıcı Details
ekranı</figcaption>
</figure>
------------------------------------------------------------

Admin Details ekranı

Status update ve delete işlemleri.

<figure>
<img src="screenshots/admin-details.png" alt="Admin Details ekranı" />
<figcaption aria-hidden="true">Admin Details ekranı</figcaption>
</figure>
------------------------------------------------------------

Status filtresi uygulanmış liste ekranı

<figure>
<img src="screenshots/status-filter.png"
alt="Status filtresi uygulanmış liste ekranı" />
<figcaption aria-hidden="true">Status filtresi uygulanmış liste
ekranı</figcaption>
</figure>

-----------------------------------------------------------------------------

English 

1) About the Project

In this project, I developed a Feature Request Portal where users can
create new feature requests and other users can vote and comment on
them. I also created a management flow where admin users can change the
status of requests and soft-delete them when necessary.

New Feature Request records start with the Pending status
automatically. Anonymous users can only see records with the Approved
status. Logged-in users can create new requests, add comments, and vote
only once for each Feature Request.

2) Technologies I Used

- ABP Framework
- ASP.NET Core MVC / Razor Pages
- Entity Framework Core
- PostgreSQL
- .NET 10
- HTML
- CSS
- JavaScript
- DataTables Library

3) Main Features I Implemented

Feature Request records are listed with Title, Vote Count, and Status
information.

I used server-side pagination on the list page and kept the page size
fixed at 15 records.

When the list is opened for the first time, the most recently created
Feature Request appears at the top by using CreationTime DESC.

When the Vote Count header is clicked, the requests with the highest
number of votes appear at the top. On the second click, this sorting
is removed and the list returns to the default CreationTime DESC
order.

I added filtering by Status and made the Status filter work together
with Vote Count sorting.

Users can open the details page of a Feature Request by clicking its
Title.

Logged-in users can create a new Feature Request and new records are
saved automatically with the Pending status.

Anonymous users can access the Feature Requests page, but they can
only see Approved records and their details.

Create, vote, comment, and admin operations are disabled for anonymous
users.

Logged-in users can vote from the details page and cannot vote for the
same Feature Request more than once.

I implemented duplicate vote control in the domain layer and also
protected it with a FeatureRequestId + CreatorId unique index in the
database.

VoteCount increases automatically when a new Vote is added.

Logged-in users can add comments from the Feature Request details
page.

Comments are displayed with the username, creation date, and comment
text.

Admin users can change the status of a Feature Request.

Admin users can soft-delete a Feature Request and the deleted record
remains in the database with IsDeleted = true.

I added a Feature Requests link to the main menu so the page can be
reached without manually entering its path.

4) User Roles and Access

- Anonymous User

Anonymous users can only list Feature Request records with the
Approved status and view their details. They do not have permission to
create a new Feature Request, vote, add comments, change status, or
delete records.

- Authenticated User

Logged-in users can create new Feature Requests, view Feature Request
details, and use the status filter. They can add comments to Feature
Requests and vote only once for each Feature Request. They do not have
permission to change status or delete records.

- Admin User

Admin users can view and manage Feature Request records. They have
permission to change the status of a Feature Request and soft-delete it.
Admin operations are also protected by permission checks on the backend.

5. Architecture and Design Decisions

I developed the project according to the layered structure of ABP
Framework. I managed entities and domain rules in the Domain layer. I
handled use cases, DTO transformations, and the flow between the UI/API
and the domain in the Application layer. I configured PostgreSQL access
and entity relationships in the EntityFrameworkCore layer. I handled the
MVC/Razor Pages UI in the Web layer.

I used FeatureRequest as the Aggregate Root. Although Vote and Comment
are stored in separate tables, I designed them as child entities of
FeatureRequest rather than independent aggregates. Because of this, I
handled Vote and Comment operations through FeatureRequest as much as
possible.

At first, AddDefaultRepositories(includeAllEntities: true) was being
used. After learning that this setting also provides repositories for
child entities, I realized that directly accessing Vote and Comment
through repositories could allow the business rules inside
FeatureRequest to be bypassed. For this reason, I switched to
AddDefaultRepositories() and limited repository access to the
Aggregate Root.

I defined DefaultWithDetailsFunc so that the Votes and Comments
navigation properties can be loaded together when FeatureRequest details
are requested. This allows child entities to be loaded with the
Aggregate Root when they are needed in detail queries.

Instead of using DTOs as exact copies of entities, I tried to separate
them according to use cases. The list, details, create, and update
operations need different data, so I found that using different DTOs for
these operations creates a cleaner and more understandable structure.

6) Installation and Running the Project

Someone downloading the project for the first time can run it by
following the steps below.

6.1) Prerequisites

The following tools need to be installed before running the project.

- .NET 10 SDK
- PostgreSQL
- Git
- Visual Studio or another .NET-compatible IDE

-----------------------------------------------

To check the installed .NET version

dotnet --version

To check the Git installation

git --version

6.2) Clone the Repository

First, open a terminal or PowerShell and clone the repository.

git clone https://github.com/buselinyaman/FeatureRequestPortal.git

Then move to the project root directory.

cd FeatureRequestPortal

6.3) Prepare PostgreSQL

Make sure the PostgreSQL service is running. You will need the Host,
Port, Username, and Password information from your local PostgreSQL
installation. The migration process is handled through DbMigrator, so
the connection string must connect to the PostgreSQL server correctly.

6.4) Connection String Settings

Configure the local PostgreSQL connection information in the following
two files.

src/FeatureRequestPortal.DbMigrator/appsettings.json

src/FeatureRequestPortal.Web/appsettings.json

Update the Host, Port, Database, Username, and Password values in the
Default connection string according to your PostgreSQL installation. Be
careful not to commit sensitive information such as your local database
password to the public repository.

Host=localhost;Port=5432;Database=<database-name>;Username=<username>;Password=<password>

6.5) Restore NuGet Packages and Build

From the project root directory, restore the dependencies first.

dotnet restore

Then build the whole solution.

dotnet build

The Error count should be 0 after the build. Warnings may not prevent
the application from compiling. If there is an Error, it should be fixed
before running DbMigrator or the Web project.

6.6) Create the Database and Apply Migrations

After configuring the connection string, run the DbMigrator project. It
applies the existing migrations to PostgreSQL and creates the initial
data required by the application.

dotnet run --project src/FeatureRequestPortal.DbMigrator

After the command completes successfully, you can check PostgreSQL and
verify that the application tables, including FeatureRequest, Vote, and
Comment, have been created.

6.7) Run the Web Application

After DbMigrator completes, run the Web project from the project root
directory.

dotnet run --project src/FeatureRequestPortal.Web

When the application starts, a localhost address is displayed in the
terminal. Open this address in the browser to access the application. If
you are using Visual Studio, you can also select the Web project as the
startup project and run it from the IDE.

6.8) Checks After the First Run

Check that the Feature Requests link is visible in the main menu.

Open the Feature Requests page without logging in and check that
only Approved records are displayed.

Log in and check that the New Feature Request button and Status
filter are visible.

Create a new Feature Request and check that it starts with the
Pending status.

Add a comment and vote as a normal user.

Try to vote for the same Feature Request again with the same user
and check that the duplicate vote is prevented.

Change the status and test soft-delete as an admin user.

Check pagination, status filtering, and Vote Count sorting on the
list page.

7) Assumptions and Additional Design Decisions

I did not show the Status filter to anonymous users because they can
already see only Approved records.

I did not allow users to select a page size on the list page. The case
requires 15 records per page, so I kept the page length fixed.

Since Vote and Comment are child entities, I handled their operations
through the FeatureRequest Aggregate Root instead of using independent
repositories for them.

I did not rely only on UI control for duplicate votes. In addition to
the domain check, I used a composite unique index in the database.

I kept UI customizations outside the main requirements of the case
limited and prioritized making the functional requirements work
correctly.

8) Challenges

- Getting Used to the ABP Framework Structure:

This was my first project using ABP Framework. Since I was more familiar
with classic MVC, I initially had difficulty understanding where some of
the structures provided by ABP came from. For example, I did not create
repository classes one by one because ABP provided them through its
conventions. Some infrastructure such as auditing and permissions was
also already available. At first, it was difficult to understand the
relationships between the many connected files in the background. As the
project progressed, I became more familiar with the structure and
realized that these built-in features remove a lot of repetitive work.

- Designing the DTO Structure Correctly:

At first, I was unsure about how many DTOs I should create and which DTO
should be used for each use case. The list, details, create, and update
operations are all related to the same entity, but I gradually
understood that they do not all need the same data. Because of this, I
added some DTOs, separated some of them, and changed some fields later.
Deciding whether to keep expanding a single DTO or split it into two
different DTOs was an important learning point for me.

- Separating the Responsibilities of the Application and Domain Layers:

In classic MVC, I was used to keeping many operations together inside a
service layer. In ABP, I worked with different structures such as
Application Service, Domain Manager, and Aggregate Root. At first, it
was difficult to decide whether an operation was a use case that
exchanged data with the UI or a rule that belonged to the domain, and
then place it in the correct layer. As the project progressed, I
understood more clearly that the Application layer manages the flow
between the UI/API and the domain, while domain rules should remain in
the Domain layer.

- Understanding FeatureRequestManager:

FeatureRequestManager was a new approach for me. At first, I had
difficulty understanding why I needed a Manager when there was already
an Application Service. Later, I understood that keeping operations in a
Domain Manager is useful when they cannot be solved only through the
entity’s own methods and require additional domain-level checks or
repository access. This helped me separate the layers more cleanly.

- Understanding the Aggregate Root and Child Entity Relationship:

Since Vote and Comment are separate entities stored in separate tables,
managing them with separate repositories initially felt natural to me.
However, I learned that they are child entities of FeatureRequest and
that business rules should be protected through the Aggregate Root.
Removing includeAllEntities: true made this concept clearer for me.

- Separating Admin, Authenticated, and Anonymous Users:

Correctly separating a logged-in user from a user with admin permissions
required attention on both the UI and backend sides. A normal user
needed to be able to vote and comment, an admin needed to update status
and delete records, and an anonymous user needed to see only Approved
records. I also learned more clearly that hiding a button is not
authorization and that permission checks are also required on the
backend.

- Debugging the UI and JavaScript:

The backend side was generally easier for me than the UI side. In C#,
many errors appeared clearly during the build. In JavaScript, the
application could still run even when I made a small syntax mistake such
as missing a comma, but the feature I added would not appear or work on
the screen. It was more difficult to determine whether the problem came
from JavaScript, a Razor element, or the table behavior, so I spent more
time experimenting on the UI side.

- Configuring the List and Vote Count Sorting:

I wanted the newest record to appear at the top when the list first
opened, the records with the highest vote count to appear first after
clicking Vote Count, and the list to return to the default sorting after
clicking it again. Managing the table behavior on the JavaScript side
together with the backend sorting was more difficult than I expected. I
tried several approaches for this feature and reverted or reorganized
some of the changes.

9) What I Learned

- Understanding the Value of ABP’s Built-in Structures:

At first, it was difficult to follow where structures such as
repositories, auditing, and permissions came from because I had not
written their code myself. After getting used to ABP, I saw that these
features can significantly reduce development time. Since I could use
infrastructure that I would normally have to set up separately in
classic MVC, I think it can remove several days of development work in a
project with a 7 to 10 day timeline.

- Designing DTOs According to Use Cases:

I learned that creating one DTO for an entity and using it everywhere is
not always the right approach. The list page, details page, create
operation, and update operation can have different data requirements. I
now understand DTOs better as structures that carry the data needed by a
specific use case rather than copies of entities.

- Understanding the Difference Between Application Service and Domain:

I learned that an Application Service manages the use case flow between
the UI/API and the domain. Tasks such as receiving data from the UI,
applying authorization checks, calling domain operations, and returning
the result as a DTO make sense in the Application layer. I also learned
that rules related to an entity’s own state should remain in the Domain
layer.

- Understanding When a Domain Manager Is Needed:

I learned that I do not need to create a Manager for every business
rule. If a rule can be solved using the state of a single Aggregate
Root, it can remain inside the entity. If multiple domain objects,
repositories, or checks are needed together, a Domain Manager can be a
better solution.

- Understanding Why the Aggregate Root Is Important:

I learned that an Aggregate Root is not only a main entity that contains
child entities. Making changes inside the aggregate through a controlled
entry point helps protect business rules. I saw the importance of this
in practice while handling Vote and Comment operations through
FeatureRequest.

- Learning That Every Entity Does Not Need a Repository:

At first, I thought that every separate table and entity should also
have a separate repository. While working with ABP’s repository
structure, I learned that independent repositories are not always
necessary for child entities. I saw that limiting repository access
according to the domain design helps prevent business rules from being
bypassed.

- Learning That UI Visibility and Authorization Are Different:

I learned that hiding a button does not mean that the user is actually
prevented from performing the operation. UI visibility is important for
user experience, but the real security check needs to be applied on the
backend through permissions and authorization.

- Using ABP Auditing and Soft-Delete Features:

I learned that I do not need to manage fields such as CreatorId,
CreationTime, LastModifierId, and LastModificationTime manually because
ABP provides them through auditing base classes. I also checked that a
soft-deleted record remains in the database with IsDeleted = true,
which helped me understand ABP’s data filter behavior better.

- Thinking About the Frontend and Backend Together:

I learned that features such as pagination, filtering, and sorting are
not solved only in JavaScript or only in C#. The information sent by the
frontend and the backend query need to work correctly together.
Debugging both sides of Vote Count sorting helped me understand this
flow better.

- Being More Careful with JavaScript Debugging;

I learned that a small JavaScript error does not always stop the whole
application. Because of this, I learned to check the browser console,
network requests, and screen behavior together. Even when the backend
build succeeds, I now check earlier whether there might be a separate
frontend error.

10) Screenshots

Anonymous Feature Request List

Only Approved records are visible.

<figure>
<img src="screenshots/anonymous-feature-request-list.png"
alt="Anonymous Feature Request List" />
<figcaption aria-hidden="true">Anonymous Feature Request
List</figcaption>
</figure>

------------------------------------------------------------

Authenticated User List

The New Feature Request button, Status filter, and list are visible.

<figure>
<img src="screenshots/authenticated-feature-request-list.png"
alt="Authenticated User List" />
<figcaption aria-hidden="true">Authenticated User List</figcaption>
</figure>

------------------------------------------------------------

New Feature Request Modal

Title and Description fields.

<figure>
<img src="screenshots/new-feature-request-modal.png"
alt="New Feature Request Modal" />
<figcaption aria-hidden="true">New Feature Request Modal</figcaption>
</figure>

------------------------------------------------------------

Normal User Details Page

Title, description, Vote Count, Vote button, and Comment field. Comments
are displayed with username, date, and comment text.

<figure>
<img src="screenshots/user-details-and-comments.png"
alt="Normal User Details Page" />
<figcaption aria-hidden="true">Normal User Details Page</figcaption>
</figure>

------------------------------------------------------------

Admin Details Page

Status update and delete operations.

<figure>
<img src="screenshots/admin-details.png" alt="Admin Details Page" />
<figcaption aria-hidden="true">Admin Details Page</figcaption>
</figure>

------------------------------------------------------------

List with Status Filter Applied

<figure>
<img src="screenshots/status-filter.png"
alt="List with Status Filter Applied" />
<figcaption aria-hidden="true">List with Status Filter
Applied</figcaption>
</figure>
