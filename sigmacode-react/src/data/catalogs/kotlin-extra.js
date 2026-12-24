import { buildDoc } from "../catalogHelper";

export default [
  buildDoc({
    id: "article:kotlin-11",
    slug: "kotlin-scope-functions-idiomatic",
    title: "Scope Functions & Idiomatic Kotlin",
    excerpt: "Memilih let, run, with, apply, dan also sesuai konteks agar kode ringkas dan tetap jelas.",
    category: "Kotlin",
    level: "Beginner",
    tags: ["Kotlin", "ScopeFunctions", "Idiomatic"],
    date: "2026-12-17",
    readTime: "6 mnt",
    lang: "kotlin",
    objectives: [
      "Membedakan let, run, with, apply, dan also.",
      "Memilih scope function berdasarkan nilai kembalian dan objek referensi.",
      "Menulis kode Kotlin yang ringkas tanpa mengorbankan keterbacaan."
    ],
    concept: "Scope functions menjalankan blok kode dalam konteks sebuah objek. let dan also memakai parameter it, sedangkan run, with, dan apply memakai receiver this. apply mengembalikan objek asal, let dan run mengembalikan hasil blok, cocok untuk transformasi atau konfigurasi.",
    syntax: "val nama = user?.let { it.name.trim() } ?: \"Tamu\"\nval builder = StringBuilder().apply { append(\"Halo\") }",
    code: `data class Profil(val nama: String, var bio: String = "")

fun main() {
    val input: String? = "  Sigma  "
    val nama = input?.trim()?.takeIf { it.isNotEmpty() } ?: "Tamu"
    val profil = Profil(nama).apply {
        bio = "Pengembang Android"
    }
    println(profil.also { println("Profil siap") })
}`,
    explanation: "apply dipakai untuk mengisi properti bio lalu mengembalikan objek Profil yang sama, sedangkan also hanya menjalankan efek samping log tanpa mengubah nilai.",
    output: "Profil siap\nProfil(nama=Sigma, bio=Pengembang Android)",
    usage: "Membersihkan input nullable, mengonfigurasi objek builder, dan merangkai efek samping log secara ringkas.",
    mistake: "Menyarangkan banyak scope function sehingga it dan this membingungkan pembaca.",
    bestPractice: "Batasi satu scope function per langkah, gunakan apply untuk inisialisasi dan let untuk transformasi nullable.",
    exercise: "Ubah kode agar memakai run untuk menghitung ringkasan profil dan with untuk mencetak nama serta bio.",
    officialUrl: "https://kotlinlang.org/docs/scope-functions.html",
    officialLabel: "Kotlin Docs: Scope Functions",
    youtubeUrl: "https://www.youtube.com/results?search_query=Kotlin+scope+functions+let+run+with+apply+also",
    youtubeChannel: "Philipp Lackner",
    relatedTopics: ["Null Safety (?, ?:, let)", "DSL & Type-Safe Builders", "Control Flow, when, dan Extension Functions"]
  }),
  buildDoc({
    id: "article:kotlin-12",
    slug: "kotlin-dsl-type-safe-builders",
    title: "DSL & Type-Safe Builders",
    excerpt: "Membangun konfigurasi berformat domain dengan lambda receiver dan anotasi DslMarker.",
    category: "Kotlin",
    level: "Advanced",
    tags: ["Kotlin", "DSL", "TypeSafeBuilders"],
    date: "2026-12-18",
    readTime: "7 mnt",
    lang: "kotlin",
    objectives: [
      "Membuat DSL internal memakai extension function dan lambda dengan receiver.",
      "Menjaga struktur blok tetap type-safe lewat anotasi DslMarker.",
      "Memanfaatkan DSL untuk konfigurasi yang mudah dibaca."
    ],
    concept: "Kotlin memungkinkan lambda dengan receiver membentuk bahasa khusus domain di dalam kode biasa. Dengan DslMarker, akses receiver luar dibatasi di dalam blok bersarang sehingga konfigurasi tetap type-safe dan tidak ambigu.",
    syntax: "@DslMarker\nannotation class KonfigDsl\n\nfun konfigurasi(block: Konfigurasi.() -> Unit): Konfigurasi",
    code: `@DslMarker
annotation class KonfigDsl
@KonfigDsl
class Konfigurasi {
    var host: String = "localhost"
    var port: Int = 8080
}
fun konfigurasi(block: Konfigurasi.() -> Unit): Konfigurasi =
    Konfigurasi().apply(block)
fun main() {
    val cfg = konfigurasi {
        host = "api.sigma.dev"
        port = 8443
    }
    println(cfg.host + ":" + cfg.port)
}`,
    explanation: "Lambda dengan receiver membuat host dan port dapat diset langsung di dalam blok konfigurasi. Anotasi DslMarker mencegah blok dalam mengakses receiver luar secara tidak sengaja.",
    output: "api.sigma.dev:8443",
    usage: "Konfigurasi Gradle Kotlin DSL, builder UI Compose, spesifikasi routing Ktor, dan konfigurasi test.",
    mistake: "Membuat DSL terlalu bebas dengan mengembalikan Unit dari semua builder sehingga kesalahan konfigurasi tidak terdeteksi.",
    bestPractice: "Tandai semua receiver DSL dengan DslMarker, beri nama fungsi yang jelas, dan tambahkan validasi di akhir builder.",
    exercise: "Tambahkan class ServerDsl dengan blok route(path) bersarang serta DslMarker lalu cetak daftar route.",
    officialUrl: "https://kotlinlang.org/docs/type-safe-builders.html",
    officialLabel: "Kotlin Docs: Type-Safe Builders",
    youtubeUrl: "https://www.youtube.com/results?search_query=Kotlin+DSL+type+safe+builders+DslMarker",
    youtubeChannel: "Philipp Lackner",
    relatedTopics: ["Scope Functions & Idiomatic Kotlin", "Control Flow, when, dan Extension Functions", "Kotlin Serialization & JSON"]
  }),
  buildDoc({
    id: "article:kotlin-13",
    slug: "kotlin-serialization-json",
    title: "Kotlin Serialization & JSON",
    excerpt: "Encode dan decode JSON type-safe memakai kotlinx.serialization, SerialName, dan konfigurasi Json.",
    category: "Kotlin",
    level: "Intermediate",
    tags: ["Kotlin", "Serialization", "JSON"],
    date: "2026-12-19",
    readTime: "6 mnt",
    lang: "kotlin",
    objectives: [
      "Menandai data class dengan Serializable untuk encode dan decode JSON.",
      "Mengatur nama field JSON memakai SerialName serta nilai default.",
      "Mengonfigurasi Json dengan ignoreUnknownKeys untuk respons API."
    ],
    concept: "kotlinx.serialization menghasilkan serializer saat kompilasi melalui plugin compiler tanpa reflection berat. Objek Json mengubah data class menjadi string JSON dan sebaliknya secara type-safe, dengan opsi untuk mengabaikan key asing dari API.",
    syntax: "@Serializable\ndata class Track(val id: Int, val title: String)\nval json = Json { ignoreUnknownKeys = true }",
    code: `import kotlinx.serialization.SerialName
import kotlinx.serialization.Serializable
import kotlinx.serialization.encodeToString
import kotlinx.serialization.json.Json

@Serializable
data class TrackDto(
    @SerialName("track_id") val id: Int,
    val title: String,
    val duration: Int = 0
)

fun main() {
    val json = Json { ignoreUnknownKeys = true }
    val teks = json.encodeToString(TrackDto(7, "Night Drive"))
    val hasil = json.decodeFromString<TrackDto>(teks)
    println(hasil.title)
}`,
    explanation: "Plugin serialization membuat parser untuk TrackDto. SerialName memetakan track_id dari JSON ke properti id, nilai default duration membuat field opsional, dan ignoreUnknownKeys mencegah error saat server menambah field baru.",
    output: "Night Drive",
    usage: "Konsumsi REST API, penyimpanan cache JSON, payload push notification, dan pertukaran data Ktor maupun Retrofit.",
    mistake: "Menambah dependency serialization tanpa plugin kotlinx-serialization di build.gradle sehingga serializer tidak dihasilkan.",
    bestPractice: "Gunakan DTO terpisah dari model domain, sediakan nilai default untuk field opsional, dan set ignoreUnknownKeys hanya pada boundary API.",
    exercise: "Tambahkan Serializable pada data class Album(val id: Int, val tracks: List<TrackDto>) lalu encode dan decode kembali.",
    officialUrl: "https://kotlinlang.org/docs/serialization.html",
    officialLabel: "Kotlin Docs: Serialization",
    youtubeUrl: "https://www.youtube.com/results?search_query=Kotlin+serialization+JSON+kotlinx+serialization+tutorial",
    youtubeChannel: "Philipp Lackner",
    relatedTopics: ["Android Networking dengan Retrofit & Serialization", "Room Database & Offline Cache", "Error Handling (Result) dan Generics"]
  }),
  buildDoc({
    id: "article:kotlin-14",
    slug: "kotlin-room-database-offline-cache",
    title: "Room Database & Offline Cache",
    excerpt: "Entity, DAO, dan Database Room untuk cache lokal reaktif dengan Flow.",
    category: "Kotlin",
    level: "Intermediate",
    tags: ["Kotlin", "Room", "SQLite", "Offline"],
    date: "2026-12-20",
    readTime: "7 mnt",
    lang: "kotlin",
    objectives: [
      "Mendefinisikan Entity, DAO, dan Database Room.",
      "Menyimpan data dari API ke cache lokal untuk akses offline.",
      "Menggunakan Flow untuk mengamati perubahan tabel."
    ],
    concept: "Room adalah lapisan abstraksi di atas SQLite yang memvalidasi query saat kompilasi. Entity mendefinisikan tabel, DAO berisi operasi query, dan Database menghubungkan keduanya sehingga aplikasi dapat menampilkan data offline.",
    syntax: "@Entity(tableName = \"track\")\ndata class TrackEntity(@PrimaryKey val id: Int, val title: String)\n@Query(\"SELECT * FROM track\") fun amati(): Flow<List<TrackEntity>>",
    code: `@Entity(tableName = "track")
data class TrackEntity(
    @PrimaryKey val id: Int,
    val title: String
)

@Dao
interface TrackDao {
    @Query("SELECT * FROM track ORDER BY title")
    fun amati(): Flow<List<TrackEntity>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun simpan(items: List<TrackEntity>)
}`,
    explanation: "Room membuat implementasi TrackDao saat kompilasi. Fungsi amati mengembalikan Flow yang memancarkan ulang daftar setiap tabel berubah, sedangkan simpan mengganti baris dengan id yang sama.",
    output: "(UI menerima Flow berisi daftar lagu dari cache lokal)",
    usage: "Aplikasi offline-first, daftar produk yang tetap tampil tanpa internet, dan sinkronisasi data berkala.",
    mistake: "Menjalankan query Room di main thread atau membuka database baru di setiap fungsi repository.",
    bestPractice: "Sediakan database lewat singleton DI, simpan query di DAO, dan gunakan OnConflictStrategy sesuai kebutuhan sinkronisasi.",
    exercise: "Tambahkan Query untuk menghapus seluruh tabel dan panggil dari fungsi suspend di repository.",
    officialUrl: "https://developer.android.com/training/data-storage/room",
    officialLabel: "Android Developers: Room",
    youtubeUrl: "https://www.youtube.com/results?search_query=Android+Room+database+Kotlin+Flow+offline+cache",
    youtubeChannel: "Philipp Lackner",
    relatedTopics: ["Kotlin Serialization & JSON", "DataStore & Manajemen Preferensi", "Coroutines dan Flow (Async Aman)"]
  }),
  buildDoc({
    id: "article:kotlin-15",
    slug: "kotlin-datastore-manajemen-preferensi",
    title: "DataStore & Manajemen Preferensi",
    excerpt: "Pengganti SharedPreferences yang asinkron, atomik, dan reaktif dengan Flow.",
    category: "Kotlin",
    level: "Beginner",
    tags: ["Kotlin", "DataStore", "Preferences"],
    date: "2026-12-21",
    readTime: "6 mnt",
    lang: "kotlin",
    objectives: [
      "Memilih Preferences DataStore atau Proto DataStore untuk data pengaturan.",
      "Membaca nilai preferensi sebagai Flow yang aman dari main thread.",
      "Menulis pembaruan atomik dengan edit DataStore."
    ],
    concept: "Jetpack DataStore menggantikan SharedPreferences dengan API asinkron serta pembaruan atomik yang aman dari race condition. Preferences DataStore menyimpan key-value ringan, sedangkan Proto DataStore menyimpan objek bertipe dengan skema jelas.",
    syntax: "val Context.dataStore by preferencesDataStore(name = \"pengaturan\")\nval tema = dataStore.data.map { it[TEMA_GELAP] ?: false }",
    code: `val Context.dataStore by preferencesDataStore(name = "pengaturan")
val TEMA_GELAP = booleanPreferencesKey("tema_gelap")

class PengaturanStore(private val context: Context) {
    val temaGelap: Flow<Boolean> = context.dataStore.data
        .map { prefs -> prefs[TEMA_GELAP] ?: false }

    suspend fun setTemaGelap(aktif: Boolean) {
        context.dataStore.edit { prefs ->
            prefs[TEMA_GELAP] = aktif
        }
    }
}`,
    explanation: "dataStore.data memancarkan nilai terbaru setiap kali preferensi berubah, sedangkan edit memperbarui key secara atomik di dalam satu transaksi.",
    output: "(Flow temaGelap mengeluarkan false lalu true setelah setTemaGelap(true))",
    usage: "Pengaturan tema, bahasa, notifikasi, status onboarding, dan preferensi pengguna lain yang ringan.",
    mistake: "Membaca DataStore dengan runBlocking di main thread atau menulis dua key dalam dua panggilan edit terpisah.",
    bestPractice: "Ekspos DataStore sebagai Flow, kumpulkan di ViewModel, dan gunakan satu edit untuk perubahan yang saling terkait.",
    exercise: "Tambahkan key bahasa bertipe stringPreferencesKey beserta fungsi setBahasa dan flow bahasa.",
    officialUrl: "https://developer.android.com/topic/libraries/architecture/datastore",
    officialLabel: "Android Developers: DataStore",
    youtubeUrl: "https://www.youtube.com/results?search_query=Android+DataStore+preferences+Kotlin+tutorial",
    youtubeChannel: "Philipp Lackner",
    relatedTopics: ["Room Database & Offline Cache", "Coroutines dan Flow (Async Aman)", "Scope Functions & Idiomatic Kotlin"]
  }),
  buildDoc({
    id: "article:kotlin-16",
    slug: "kotlin-workmanager-background-jobs",
    title: "WorkManager & Background Jobs",
    excerpt: "Menjadwalkan sinkronisasi tahan reboot dengan constraint jaringan, retry, dan unique work.",
    category: "Kotlin",
    level: "Intermediate",
    tags: ["Kotlin", "WorkManager", "Background"],
    date: "2026-12-22",
    readTime: "7 mnt",
    lang: "kotlin",
    objectives: [
      "Menjadwalkan pekerjaan tahan reboot dengan WorkManager.",
      "Membedakan OneTimeWorkRequest dan PeriodicWorkRequest.",
      "Menerapkan constraint jaringan serta unique work untuk sinkronisasi."
    ],
    concept: "WorkManager menjalankan tugas deferred yang dijamin berjalan meskipun aplikasi ditutup atau perangkat restart. Cocok untuk sinkronisasi cache dan upload file, sementara pekerjaan yang harus segera selesai cukup memakai coroutine di foreground.",
    syntax: "val request = OneTimeWorkRequestBuilder<SyncWorker>()\n    .setConstraints(Constraints.Builder().setRequiredNetworkType(NetworkType.CONNECTED).build())\n    .build()",
    code: `class SyncWorker(
    context: Context,
    params: WorkerParameters
) : CoroutineWorker(context, params) {
    override suspend fun doWork(): Result {
        return try {
            sinkronkanCache()
            Result.success()
        } catch (error: IOException) {
            if (runAttemptCount < 3) Result.retry() else Result.failure()
        }
    }
}`,
    explanation: "CoroutineWorker menjalankan doWork di background. Bila terjadi IOException, worker meminta retry hingga tiga percobaan lalu menyerah dengan failure.",
    output: "(Worker berjalan saat koneksi internet tersedia dan menandai status sukses)",
    usage: "Sinkronisasi data offline, upload foto, backup berkala, dan pembersihan cache yang harus tetap berjalan.",
    mistake: "Memakai WorkManager untuk tugas singkat yang cukup dengan viewModelScope, atau mengembalikan Result.retry tanpa batas.",
    bestPractice: "Tetapkan constraint yang tepat, gunakan enqueueUniqueWork untuk sinkronisasi, dan observasi WorkInfo untuk menampilkan status.",
    exercise: "Buat PeriodicWorkRequest yang menjalankan SyncWorker setiap 6 jam dengan constraint jaringan dan baterai tidak rendah.",
    officialUrl: "https://developer.android.com/topic/libraries/architecture/workmanager",
    officialLabel: "Android Developers: WorkManager",
    youtubeUrl: "https://www.youtube.com/results?search_query=Android+WorkManager+Kotlin+background+work+tutorial",
    youtubeChannel: "Philipp Lackner",
    relatedTopics: ["Room Database & Offline Cache", "Notification & Runtime Permissions", "Coroutines dan Flow (Async Aman)"]
  }),
  buildDoc({
    id: "article:kotlin-17",
    slug: "kotlin-compose-state-side-effects-navigation",
    title: "Compose State, Side Effects & Navigation",
    excerpt: "rememberSaveable, LaunchedEffect, dan navigasi deklaratif dengan Navigation Compose.",
    category: "Kotlin",
    level: "Intermediate",
    tags: ["Kotlin", "Compose", "Navigation", "State"],
    date: "2026-12-23",
    readTime: "7 mnt",
    lang: "kotlin",
    objectives: [
      "Mengingat state UI dengan remember dan rememberSaveable.",
      "Menjalankan efek samping memakai LaunchedEffect serta DisposableEffect.",
      "Menavigasi antar Composable dengan NavHost dan navController."
    ],
    concept: "State di Compose dapat bertahan melewati recomposition dengan remember, dan melewati rotasi layar dengan rememberSaveable. Efek samping seperti memuat data dijalankan di LaunchedEffect agar tidak dipicu setiap recomposition, sedangkan navigasi dikelola Navigation Compose.",
    syntax: "var hitung by rememberSaveable { mutableStateOf(0) }\nLaunchedEffect(id) { viewModel.muat(id) }",
    code: `@Composable
fun TrackDetail(navController: NavController, id: Int) {
    var judul by rememberSaveable { mutableStateOf("Memuat") }
    LaunchedEffect(id) {
        judul = "Detail lagu $id"
    }
    Column {
        Text(judul)
        Button(onClick = { navController.popBackStack() }) {
            Text("Kembali")
        }
    }
}`,
    explanation: "rememberSaveable mempertahankan judul saat rotasi, LaunchedEffect(id) hanya berjalan ulang ketika id berubah, dan tombol Kembali meminta navController menutup layar saat ini.",
    output: "(Layar menampilkan 'Detail lagu 7' lalu tombol Kembali memanggil popBackStack)",
    usage: "Halaman detail, alur onboarding, bottom navigation, dan layar yang memuat data berdasarkan parameter rute.",
    mistake: "Menjalankan pemanggilan API langsung di body Composable tanpa LaunchedEffect sehingga terpanggil setiap recomposition.",
    bestPractice: "Angkat state ke ViewModel, gunakan rememberSaveable hanya untuk state UI lokal, dan berikan key pada LaunchedEffect sesuai parameter.",
    exercise: "Buat NavHost dengan rute home dan detail/{id}, lalu baca argumen id di composable tujuan.",
    officialUrl: "https://developer.android.com/develop/ui/compose/state",
    officialLabel: "Android Developers: Compose State",
    youtubeUrl: "https://www.youtube.com/results?search_query=Jetpack+Compose+state+side+effects+navigation+tutorial",
    youtubeChannel: "Philipp Lackner",
    relatedTopics: ["Jetpack Compose Dasar", "Compose UI Testing & Instrumentation", "Android Architecture dan Unit Testing"]
  }),
  buildDoc({
    id: "article:kotlin-18",
    slug: "kotlin-notification-runtime-permissions",
    title: "Notification & Runtime Permissions",
    excerpt: "Meminta izin POST_NOTIFICATIONS di Android 13+, membuat channel, dan menampilkan notifikasi.",
    category: "Kotlin",
    level: "Intermediate",
    tags: ["Kotlin", "Notification", "Permissions", "Android"],
    date: "2026-12-24",
    readTime: "6 mnt",
    lang: "kotlin",
    objectives: [
      "Meminta izin POST_NOTIFICATIONS pada Android 13 ke atas.",
      "Membuat channel notifikasi dan menampilkan notifikasi.",
      "Memeriksa serta meminta izin runtime dengan ActivityResult launcher."
    ],
    concept: "Sejak Android 13, notifikasi membutuhkan izin runtime POST_NOTIFICATIONS. Notifikasi juga wajib memakai NotificationChannel pada Android 8 ke atas, dan permintaan izin harus dijelaskan sebelum dialog sistem muncul.",
    syntax: "val launcher = rememberLauncherForActivityResult(\n  ActivityResultContracts.RequestPermission()\n) { granted -> ... }",
    code: `val context = LocalContext.current
val launcher = rememberLauncherForActivityResult(
    ActivityResultContracts.RequestPermission()
) { granted ->
    if (granted) tampilkanNotifikasi(context)
}
Button(onClick = {
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
        launcher.launch(Manifest.permission.POST_NOTIFICATIONS)
    } else {
        tampilkanNotifikasi(context)
    }
}) {
    Text("Izinkan Notifikasi")
}`,
    explanation: "Di Android 13 ke atas tombol meminta izin POST_NOTIFICATIONS lewat ActivityResult launcher, sedangkan versi lama langsung menampilkan notifikasi tanpa izin runtime.",
    output: "(Dialog izin muncul di Android 13+, notifikasi tampil setelah diizinkan)",
    usage: "Pengingat jadwal, notifikasi pesan masuk, promo aplikasi, dan konfirmasi unduhan selesai.",
    mistake: "Meminta izin langsung saat aplikasi dibuka tanpa konteks atau lupa membuat NotificationChannel di Android 8.",
    bestPractice: "Minta izin saat pengguna memicu fitur terkait, cek shouldShowRequestPermissionRationale, dan gunakan channel dengan prioritas sesuai.",
    exercise: "Buat channel bernama update dengan NotificationManagerCompat lalu tampilkan notifikasi berisi judul dan teks singkat.",
    officialUrl: "https://developer.android.com/develop/ui/views/notifications/notification-permission",
    officialLabel: "Android Developers: Notification Permission",
    youtubeUrl: "https://www.youtube.com/results?search_query=Android+13+POST_NOTIFICATIONS+runtime+permission+notification+Kotlin",
    youtubeChannel: "Philipp Lackner",
    relatedTopics: ["WorkManager & Background Jobs", "Compose State, Side Effects & Navigation", "Jetpack Compose Dasar"]
  }),
  buildDoc({
    id: "article:kotlin-19",
    slug: "kotlin-compose-ui-testing-instrumentation",
    title: "Compose UI Testing & Instrumentation",
    excerpt: "Menulis test UI Compose dengan createComposeRule, semantics finder, dan assertion perilaku.",
    category: "Kotlin",
    level: "Advanced",
    tags: ["Kotlin", "Compose", "Testing", "Instrumentation"],
    date: "2026-12-25",
    readTime: "7 mnt",
    lang: "kotlin",
    objectives: [
      "Menulis test Compose memakai createComposeRule dan semantics.",
      "Mencari node dengan onNodeWithText serta melakukan klik.",
      "Menjalankan instrumentation test di emulator atau perangkat."
    ],
    concept: "Compose UI test berinteraksi dengan node berdasarkan semantics tree, bukan referensi view. createComposeRule memasang Composable dalam lingkungan uji, lalu finder dan assertion memverifikasi perilaku UI saat pengguna menekan tombol atau memasukkan teks.",
    syntax: "@get:Rule\nval composeRule = createComposeRule()\ncomposeRule.onNodeWithText(\"Simpan\").performClick()",
    code: `@RunWith(AndroidJUnit4::class)
class CounterTest {
    @get:Rule
    val rule = createComposeRule()

    @Test
    fun tombolMenambahNilai() {
        rule.setContent { CounterScreen() }
        rule.onNodeWithText("Tambah").performClick()
        rule.onNodeWithText("Nilai: 1").assertIsDisplayed()
    }
}`,
    explanation: "setContent memasang CounterScreen, performClick mensimulasikan interaksi, dan assertIsDisplayed memastikan teks state terbaru tampil.",
    output: "(Test lulus bila teks Nilai: 1 muncul setelah tombol Tambah diklik)",
    usage: "Regresi alur login, validasi form Compose, pengujian navigasi, dan pipeline instrumentasi di perangkat.",
    mistake: "Memakai Thread.sleep alih-alih waitUntil atau memilih node berdasarkan posisi piksel sehingga test rapuh.",
    bestPractice: "Tambahkan testTag atau contentDescription untuk elemen penting, gunakan waitUntil untuk operasi asinkron, dan jalankan di CI dengan emulator.",
    exercise: "Tambahkan test yang memanggil tombol Tambah dua kali dan memverifikasi teks Nilai: 2.",
    officialUrl: "https://developer.android.com/develop/ui/compose/testing",
    officialLabel: "Android Developers: Compose Testing",
    youtubeUrl: "https://www.youtube.com/results?search_query=Jetpack+Compose+UI+testing+createComposeRule+instrumentation",
    youtubeChannel: "Philipp Lackner",
    relatedTopics: ["Jetpack Compose Dasar", "Compose State, Side Effects & Navigation", "Android Architecture dan Unit Testing"]
  }),
  buildDoc({
    id: "article:kotlin-20",
    slug: "kotlin-ktor-client-server-kmp",
    title: "Ktor Client/Server & Pengenalan KMP",
    excerpt: "Routing Ktor server, HttpClient dengan JSON, dan berbagi kode lintas platform dengan Kotlin Multiplatform.",
    category: "Kotlin",
    level: "Advanced",
    tags: ["Kotlin", "Ktor", "KMP", "Networking"],
    date: "2026-12-26",
    readTime: "8 mnt",
    lang: "kotlin",
    objectives: [
      "Membuat Ktor client dengan ContentNegotiation serta JSON.",
      "Mendefinisikan endpoint Ktor server sederhana.",
      "Memahami struktur project Kotlin Multiplatform untuk berbagi kode."
    ],
    concept: "Ktor adalah framework HTTP Kotlin yang berjalan di JVM, Android, iOS, dan JS. Ktor Client menangani request keluar, sedangkan Ktor Server menyediakan routing. Kotlin Multiplatform memungkinkan modul bersama seperti model dan klien API dipakai ulang lintas platform.",
    syntax: "val client = HttpClient(CIO) {\n    install(ContentNegotiation) { json() }\n}",
    code: `fun Application.module() {
    install(ContentNegotiation) { json() }
    routing {
        get("/health") {
            call.respond(mapOf("status" to "ok"))
        }
        get("/tracks/{id}") {
            val id = call.parameters["id"] ?: "0"
            call.respondText("Track $id")
        }
    }
}`,
    explanation: "modul Application memasang negosiasi JSON lalu mendefinisikan dua rute. Handler health mengembalikan map yang diserialisasi otomatis, sedangkan tracks/{id} membaca parameter path dan membalas teks.",
    output: "GET /health -> 200 OK {\"status\":\"ok\"}",
    usage: "Backend API ringan, layanan mikro berbasis Kotlin, klien API lintas platform, dan aplikasi Android plus iOS dengan logika bersama.",
    mistake: "Membuat HttpClient baru di setiap fungsi tanpa menutupnya atau menaruh logika platform langsung di modul commonMain tanpa expect dan actual.",
    bestPractice: "Bagikan HttpClient lewat DI, konfigurasikan timeout dan logging, dan pisahkan kode platform ke source set masing-masing.",
    exercise: "Tambahkan endpoint GET /tracks yang mengembalikan daftar judul dari listOf dan uji dengan curl.",
    officialUrl: "https://ktor.io/docs/welcome.html",
    officialLabel: "Ktor Documentation",
    youtubeUrl: "https://www.youtube.com/results?search_query=Ktor+client+server+Kotlin+Multiplatform+tutorial",
    youtubeChannel: "Philipp Lackner",
    relatedTopics: ["Kotlin Serialization & JSON", "Coroutines dan Flow (Async Aman)", "Android Networking dengan Retrofit & Serialization"]
  })
];
