import { buildDoc } from "../catalogHelper";

export default [
  buildDoc({
    id: "article:kotlin-1",
    slug: "kotlin-intro",
    title: "Pengenalan Kotlin (val, var, String Template)",
    excerpt: "Sintaks dasar Kotlin yang ringkas, aman dari null, dan modern untuk Android maupun JVM.",
    category: "Kotlin",
    level: "Beginner",
    tags: ["Kotlin", "Android", "Dasar"],
    date: "2026-12-15",
    readTime: "5 mnt",
    lang: "kotlin",
    objectives: [
      "Membedakan referensi read-only val dan mutable var.",
      "Menggunakan type inference dan string template.",
      "Menulis titik masuk fun main() sederhana."
    ],
    concept: "Kotlin berjalan di JVM dengan sintaks lebih ringkas dan aman dibanding Java klasik. Secara default selalu gunakan val agar data tidak berubah tak sengaja.",
    syntax: "val nama = \"Sigma\"\nvar hitung = 0",
    code: 'fun main() {\n    val app = "SigmaMusic"\n    var count = 1\n    count += 1\n    println("$app memutar lagu ke-$count")\n}',
    explanation: "$app dan $count otomatis disisipkan ke dalam string tanpa tanda +.",
    output: "SigmaMusic memutar lagu ke-2",
    usage: "Pengembangan aplikasi Android native, backend Ktor/Spring, dan konfigurasi Gradle Kotlin DSL.",
    mistake: "Memakai var untuk semua properti walau tidak pernah diubah nilainya.",
    bestPractice: "Pilih val secara default dan gunakan var hanya saat state harus di-reassign.",
    exercise: "Buat program main() yang menyimpan nama kota dan tahun dalam val lalu mencetak kalimat perkenalan dengan string template.",
    officialUrl: "https://kotlinlang.org/docs/basic-syntax.html",
    officialLabel: "Kotlin Docs: Basic Syntax",
    youtubeUrl: "https://www.youtube.com/watch?v=dzUc9vrsldM",
    youtubeChannel: "Philipp Lackner",
    relatedTopics: ["Null Safety Kotlin", "Control Flow dan Functions Kotlin", "OOP, Data Class, dan Sealed Class"]
  }),
  buildDoc({
    id: "article:kotlin-2",
    slug: "kotlin-null-safety",
    title: "Null Safety (?, ?:, let)",
    excerpt: "Menghilangkan mayoritas NullPointerException langsung saat kompilasi.",
    category: "Kotlin",
    level: "Beginner",
    tags: ["Kotlin", "Null Safety", "Dasar"],
    date: "2026-12-16",
    readTime: "6 mnt",
    lang: "kotlin",
    objectives: [
      "Membedakan tipe non-null (String) dan nullable (String?).",
      "Menggunakan safe call (?.), elvis operator (?:), dan ?.let {}.",
      "Menghindari operator berbahaya !!."
    ],
    concept: "Sistem tipe Kotlin memaksa pengembang menangani potensi null secara eksplisit sebelum kode dikompilasi sehingga crash di perangkat pengguna dapat ditekan.",
    syntax: "val len = text?.length ?: 0",
    code: 'fun formatJudul(raw: String?): String {\n    return raw?.trim()?.takeIf { it.isNotEmpty() } ?: "Tanpa Judul"\n}\nfun main() {\n    println(formatJudul("  Night Drive  "))\n    println(formatJudul(null))\n    println(formatJudul("   "))\n}',
    explanation: "takeIf mengembalikan null bila string kosong setelah trim, sehingga operator elvis ?: langsung memberi fallback \"Tanpa Judul\".",
    output: "Night Drive\nTanpa Judul\nTanpa Judul",
    usage: "Parsing field opsional dari JSON API, membaca Bundle Intent, dan state input form.",
    mistake: "Memakai operator !! yang langsung melempar NullPointerException saat field server kosong.",
    bestPractice: "Tangani null menggunakan ?., ?:, atau ?.let {} di layer mapper DTO.",
    exercise: "Tulis fungsi getDomain(email: String?): String? yang mengembalikan bagian setelah @ dengan aman.",
    officialUrl: "https://kotlinlang.org/docs/null-safety.html",
    officialLabel: "Kotlin Docs: Null Safety",
    youtubeUrl: "https://www.youtube.com/watch?v=dzUc9vrsldM",
    youtubeChannel: "Philipp Lackner",
    relatedTopics: ["Pengenalan Kotlin", "OOP, Data Class, dan Sealed Class", "Error Handling dan Generics"]
  }),
  buildDoc({
    id: "article:kotlin-3",
    slug: "kotlin-control-functions",
    title: "Control Flow, when, dan Extension Functions",
    excerpt: "Memakai if/when sebagai expression serta menambah helper bersih lewat extension function.",
    category: "Kotlin",
    level: "Beginner",
    tags: ["Kotlin", "When", "Functions"],
    date: "2026-12-17",
    readTime: "6 mnt",
    lang: "kotlin",
    objectives: [
      "Mengganti switch klasik dengan when yang ekspresif.",
      "Menggunakan default dan named argument pada fungsi.",
      "Membuat extension function untuk merapikan helper berulang."
    ],
    concept: "when dapat mencocokkan nilai, rentang angka (in 1..5), maupun tipe objek (is String). Extension function memungkinkan kita menambah method praktis ke tipe yang sudah ada tanpa mewarisinya.",
    syntax: "fun String.slugify(): String",
    code: 'fun String.toSlug(): String = lowercase().trim().replace(" ", "-")\nfun labelDurasi(detik: Int): String = when {\n    detik < 60 -> "Pendek"\n    detik in 60..240 -> "Standar"\n    else -> "Panjang"\n}\nfun main() {\n    println("Belajar Kotlin".toSlug())\n    println(labelDurasi(180))\n}',
    explanation: "toSlug menjadi helper yang terasa alami ketika dipanggil langsung pada objek String.",
    output: "belajar-kotlin\nStandar",
    usage: "Format durasi audio, pembentukan slug, dan mapping status UI.",
    mistake: "Menumpuk extension function global tak relevan yang membingungkan autocomplete.",
    bestPractice: "Batasi extension function pada helper murni yang jelas domainnya.",
    exercise: "Buat extension function Int.toTimeText() yang mengubah 125 detik menjadi \"2:05\".",
    officialUrl: "https://kotlinlang.org/docs/extensions.html",
    officialLabel: "Kotlin Docs: Extensions",
    youtubeUrl: "https://www.youtube.com/watch?v=dzUc9vrsldM",
    youtubeChannel: "Philipp Lackner",
    relatedTopics: ["Null Safety Kotlin", "Collections dan Lambdas", "OOP, Data Class, dan Sealed Class"]
  }),
  buildDoc({
    id: "article:kotlin-4",
    slug: "kotlin-oop-data-sealed",
    title: "OOP, Data Class, dan Sealed Interface",
    excerpt: "Memodelkan state layar Android yang presisi memakai data class dan sealed hierarchy.",
    category: "Kotlin",
    level: "Intermediate",
    tags: ["Kotlin", "OOP", "Sealed"],
    date: "2026-12-18",
    readTime: "7 mnt",
    lang: "kotlin",
    objectives: [
      "Memahami manfaat otomatis data class (equals, hashCode, copy).",
      "Memodelkan UiState (Loading, Success, Error) dengan sealed interface.",
      "Menggunakan when exhaustive tanpa cabang else yang menyembunyikan state."
    ],
    concept: "Kombinasi data class dan sealed interface adalah pola standar di Android modern. Seluruh state yang mungkin terjadi dibatasi pada compile time sehingga UI selalu menangani kondisi loading, sukses, dan error.",
    syntax: "sealed interface UiState\ndata class Track(val id: Int, val title: String)",
    code: 'data class Track(val id: Int, val title: String)\nsealed interface TrackUiState {\n    data object Loading : TrackUiState\n    data class Success(val items: List<Track>) : TrackUiState\n    data class Error(val message: String) : TrackUiState\n}\nfun render(state: TrackUiState): String = when (state) {\n    TrackUiState.Loading -> "Memuat..."\n    is TrackUiState.Success -> "${state.items.size} lagu"\n    is TrackUiState.Error -> "Gagal: ${state.message}"\n}\nfun main() {\n    println(render(TrackUiState.Success(listOf(Track(1, "Pulse")))))\n}',
    explanation: "Smart cast Kotlin otomatis mengenali state.items di dalam cabang is TrackUiState.Success.",
    output: "1 lagu",
    usage: "Manajemen state ViewModel, DTO jaringan, dan hasil autentikasi.",
    mistake: "Memakai beberapa boolean terpisah (isLoading, isError, hasData) yang rawan menghasilkan kombinasi state mustahil.",
    bestPractice: "Gunakan sealed interface dan data class immutable untuk merepresentasikan UI state.",
    exercise: "Tambahkan state data object Empty pada TrackUiState dan lengkapi cabang rendering di fungsi render().",
    officialUrl: "https://kotlinlang.org/docs/sealed-classes.html",
    officialLabel: "Kotlin Docs: Sealed Classes",
    youtubeUrl: "https://www.youtube.com/watch?v=dzUc9vrsldM",
    youtubeChannel: "Philipp Lackner",
    relatedTopics: ["Collections dan Lambdas", "Coroutines dan Flow", "Jetpack Compose Dasar"]
  }),
  buildDoc({
    id: "article:kotlin-5",
    slug: "kotlin-collections-lambdas",
    title: "Collections dan Higher-Order Lambdas",
    excerpt: "Mengolah List, Set, dan Map secara deklaratif dengan filter, map, groupBy, dan sortedBy.",
    category: "Kotlin",
    level: "Intermediate",
    tags: ["Kotlin", "Collections", "Lambdas"],
    date: "2026-12-19",
    readTime: "6 mnt",
    lang: "kotlin",
    objectives: [
      "Membedakan List/Map read-only dan MutableList/MutableMap.",
      "Menggunakan filter, map, distinct, dan groupBy secara efisien.",
      "Memakai trailing lambda dan parameter implisit it dengan bijak."
    ],
    concept: "Library koleksi Kotlin sangat kaya dan mengutamakan immutability. Pada rantai operasi panjang atau data besar, sequence (asSequence()) menghindari pembuatan list perantara berulang.",
    syntax: "items.filter { it.active }.map { it.title }",
    code: 'data class Song(val title: String, val genre: String)\nfun main() {\n    val songs = listOf(\n        Song("Night", "LoFi"),\n        Song("Echo", "Synth"),\n        Song("Rain", "LoFi")\n    )\n    val byGenre = songs.groupBy { it.genre }.mapValues { entry -> entry.value.map { it.title } }\n    println(byGenre)\n}',
    explanation: "groupBy mengelompokkan lagu berdasarkan genre, lalu mapValues menyederhanakan tiap grup menjadi daftar judulnya.",
    output: "{LoFi=[Night, Rain], Synth=[Echo]}",
    usage: "Caching daftar lagu per genre, filter pencarian instan, dan deduplikasi hasil API.",
    mistake: "Mengekspos MutableList langsung dari ViewModel ke Composable.",
    bestPractice: "Gunakan parameter bernama di dalam lambda bersarang agar kode tetap mudah dibaca.",
    exercise: "Dari daftar songs, ambil semua genre unik yang terurut alfabet memakai map, distinct, dan sorted.",
    officialUrl: "https://kotlinlang.org/docs/collections-overview.html",
    officialLabel: "Kotlin Docs: Collections",
    youtubeUrl: "https://www.youtube.com/watch?v=dzUc9vrsldM",
    youtubeChannel: "Philipp Lackner",
    relatedTopics: ["OOP, Data Class, dan Sealed Class", "Coroutines dan Flow", "Control Flow dan Functions Kotlin"]
  }),
  buildDoc({
    id: "article:kotlin-6",
    slug: "kotlin-errors-generics",
    title: "Error Handling (Result) dan Generics",
    excerpt: "Menangani exception jaringan secara rapi memakai runCatching dan class generik.",
    category: "Kotlin",
    level: "Intermediate",
    tags: ["Kotlin", "Generics", "Error"],
    date: "2026-12-20",
    readTime: "6 mnt",
    lang: "kotlin",
    objectives: [
      "Menangani kegagalan parsing atau jaringan tanpa memicu crash.",
      "Memahami risiko menelan CancellationException pada coroutine.",
      "Membuat class atau fungsi generik reusable."
    ],
    concept: "Selain try/catch standar, Kotlin menyediakan tipe Result<T> dan fungsi runCatching {} untuk membungkus operasi berisiko menjadi hasil sukses atau gagal yang bisa diolah berantai.",
    syntax: "fun <T> wrap(data: T): ApiResult<T>",
    code: 'fun parsePort(raw: String): Result<Int> =\n    runCatching { raw.toInt() }\n        .mapCatching { port ->\n            require(port in 1..65535) { "Port di luar rentang" }\n            port\n        }\nfun main() {\n    println(parsePort("8080").getOrNull())\n    println(parsePort("99999").exceptionOrNull()?.message)\n}',
    explanation: "require melempar IllegalArgumentException yang otomatis ditangkap mapCatching sebagai Result.failure.",
    output: "8080\nPort di luar rentang",
    usage: "Layer repository Android, validasi input pengguna, dan wrapper respons API.",
    mistake: "Memakai runCatching di dalam fungsi suspend tanpa melempar ulang CancellationException.",
    bestPractice: "Tangkap exception spesifik (IOException, HttpException) saat bekerja dengan coroutine jaringan.",
    exercise: "Buat fungsi generik <T> firstOrDefault(list: List<T>, fallback: T): T dan uji dengan List kosong.",
    officialUrl: "https://kotlinlang.org/docs/generics.html",
    officialLabel: "Kotlin Docs: Generics",
    youtubeUrl: "https://www.youtube.com/results?search_query=Kotlin+Result+runCatching+Coroutines+Philipp+Lackner",
    youtubeChannel: "Philipp Lackner",
    relatedTopics: ["Null Safety Kotlin", "Coroutines dan Flow", "Android Architecture dan Testing"]
  }),
  buildDoc({
    id: "article:kotlin-7",
    slug: "kotlin-coroutines-flow",
    title: "Coroutines dan Flow (Async Aman)",
    excerpt: "Structured concurrency, Dispatcher IO/Main, pembatalan Job, dan StateFlow.",
    category: "Kotlin",
    level: "Advanced",
    tags: ["Kotlin", "Coroutines", "Flow"],
    date: "2026-12-21",
    readTime: "8 mnt",
    lang: "kotlin",
    objectives: [
      "Memilih Dispatchers.IO, Default, dan Main secara tepat.",
      "Membatalkan request lama ketika user berpindah filter atau layar.",
      "Mengalirkan perubahan state reaktif memakai StateFlow."
    ],
    concept: "Android akan membeku (ANR) bila I/O berjalan di main thread. Coroutine memindahkan tugas tunggu ke background thread dengan structured concurrency sehingga seluruh child Job otomatis dibatalkan saat scope berakhir.",
    diagram: "UI Trigger -> viewModelScope.launch\n  Job lama?.cancel()\n  withContext(Dispatchers.IO) -> Request API\n  _uiState.value = Success(data) -> UI Recompose",
    syntax: "viewModelScope.launch {\n    val res = withContext(Dispatchers.IO) { api.get() }\n}",
    code: 'import kotlinx.coroutines.*\nsuspend fun fetchSongs(genre: String): String = withContext(Dispatchers.IO) {\n    delay(150)\n    "Lagu genre $genre siap"\n}\nfun main() = runBlocking {\n    val hasil = fetchSongs("LoFi")\n    println(hasil)\n}',
    explanation: "withContext(Dispatchers.IO) memindahkan eksekusi ke thread pool I/O lalu otomatis mengembalikan hasil ke pemanggil.",
    output: "Lagu genre LoFi siap",
    usage: "Streaming data dari API backend, pencarian debounce dengan Flow, dan sinkronisasi database.",
    mistake: "Memakai GlobalScope yang bisa membocorkan memory dan terus berjalan meski Activity sudah ditutup.",
    bestPractice: "Gunakan viewModelScope atau lifecycleScope dan batalkan Job pencarian sebelumnya saat filter berubah.",
    exercise: "Tulis contoh dua panggilan async {} di dalam coroutineScope yang selesai bersamaan menggunakan await().",
    officialUrl: "https://kotlinlang.org/docs/coroutines-overview.html",
    officialLabel: "Kotlin Docs: Coroutines",
    youtubeUrl: "https://www.youtube.com/watch?v=kvfpuzSwVZ8",
    youtubeChannel: "Philipp Lackner",
    relatedTopics: ["Jetpack Compose Dasar", "Android Architecture dan Testing", "OOP, Data Class, dan Sealed Class"]
  }),
  buildDoc({
    id: "article:kotlin-8",
    slug: "kotlin-jetpack-compose",
    title: "Jetpack Compose Dasar",
    excerpt: "Membangun UI Android deklaratif memakai @Composable, state hoisting, dan LazyColumn.",
    category: "Kotlin",
    level: "Advanced",
    tags: ["Kotlin", "Compose", "Android"],
    date: "2026-12-22",
    readTime: "8 mnt",
    lang: "kotlin",
    objectives: [
      "Memahami recomposition dan fungsi remember / mutableStateOf.",
      "Menerapkan state hoisting agar komponen mudah dipakai ulang dan diuji.",
      "Merender daftar panjang efisien dengan LazyColumn."
    ],
    concept: "Pada Jetpack Compose tampilan merupakan hasil fungsi dari state saat ini. Saat state berubah, hanya bagian Composable yang membaca state tersebut yang dirender ulang (recompose).",
    syntax: "@Composable\nfun Greeting(name: String) {\n    Text(text = \"Halo $name\")\n}",
    code: '@Composable\nfun FilterChipRow(\n    selected: String,\n    options: List<String>,\n    onSelect: (String) -> Unit\n) {\n    Row {\n        options.forEach { genre ->\n            FilterChip(\n                selected = genre == selected,\n                onClick = { onSelect(genre) },\n                label = { Text(genre) }\n            )\n        }\n    }\n}',
    explanation: "State selected diangkat ke parent (state hoisting) sehingga FilterChipRow menjadi murni, mudah dipreview, dan tidak menyimpan state ganda.",
    output: "(Row menampilkan FilterChip untuk tiap genre dan memanggil onSelect saat dipilih)",
    usage: "Halaman utama pemutar musik, mini player, daftar lagu, dan transisi antar layar Android.",
    mistake: "Memanggil API jaringan langsung di body fungsi @Composable alih-alih di ViewModel atau LaunchedEffect.",
    bestPractice: "Gunakan key stabil pada LazyColumn(items(..., key = { it.id })) agar animasi dan scroll tetap mulus.",
    exercise: "Buat Composable Counter stateless yang menerima count: Int dan onIncrement: () -> Unit sebagai parameter.",
    officialUrl: "https://developer.android.com/compose",
    officialLabel: "Android Developers: Jetpack Compose",
    youtubeUrl: "https://www.youtube.com/watch?v=6_wK_Ud8--0",
    youtubeChannel: "Philipp Lackner",
    relatedTopics: ["Coroutines dan Flow", "Android Architecture dan Testing", "OOP, Data Class, dan Sealed Class"]
  }),
  buildDoc({
    id: "article:kotlin-9",
    slug: "kotlin-architecture-testing",
    title: "Android Architecture dan Unit Testing",
    excerpt: "Pemisahan UI, ViewModel, Repository, dan pengujian logika memakai JUnit.",
    category: "Kotlin",
    level: "Advanced",
    tags: ["Kotlin", "Architecture", "Testing"],
    date: "2026-12-23",
    readTime: "7 mnt",
    lang: "kotlin",
    objectives: [
      "Menerapkan alur data searah (Unidirectional Data Flow).",
      "Memisahkan logika UI dari akses API lewat Repository.",
      "Menulis unit test cepat untuk mapper dan helper domain."
    ],
    concept: "Arsitektur bersih menjaga aplikasi tetap mudah diubah saat API berubah. Composable hanya menampilkan StateFlow dari ViewModel, ViewModel memanggil Repository, dan Repository menangani cache serta request jaringan.",
    diagram: "Compose UI --(event)--> ViewModel --(suspend)--> Repository --(HTTP)--> Backend API\nCompose UI <--(StateFlow)-- ViewModel <--(Result)-- Repository",
    syntax: "private val _state = MutableStateFlow<UiState>(UiState.Loading)\nval state: StateFlow<UiState> = _state.asStateFlow()",
    code: 'class GenreCache {\n    private val map = mutableMapOf<String, List<String>>()\n    fun get(genre: String): List<String>? = map[genre]\n    fun put(genre: String, songs: List<String>) {\n        map[genre] = songs\n    }\n}\nfun main() {\n    val cache = GenreCache()\n    cache.put("LoFi", listOf("Night"))\n    check(cache.get("LoFi") == listOf("Night"))\n    println("Assertion lolos")\n}',
    explanation: "Memisahkan cache menjadi class Kotlin murni membuatnya dapat diuji tanpa perlu menjalankan emulator Android.",
    output: "Assertion lolos",
    usage: "Struktur project Android skala menengah hingga besar dan pengujian CI sebelum rilis.",
    mistake: "Menempatkan pemanggilan Retrofit/OkHttp dan parsing JSON langsung di dalam file Activity atau Composable.",
    bestPractice: "Gunakan dependency injection ringan dan selalu ekspos StateFlow immutable ke layer UI.",
    exercise: "Buat interface TrackRepository dan implementasi fake in-memory untuk menguji alur sukses serta error tanpa internet.",
    officialUrl: "https://developer.android.com/topic/architecture",
    officialLabel: "Android Developers: App Architecture",
    youtubeUrl: "https://www.youtube.com/watch?v=tXC9DQRWHUQ",
    youtubeChannel: "Philipp Lackner",
    relatedTopics: ["Jetpack Compose Dasar", "Coroutines dan Flow", "OOP, Data Class, dan Sealed Class"]
  }),
  buildDoc({
    id: "article:kotlin-10",
    slug: "kotlin-retrofit-networking",
    title: "Android Networking dengan Retrofit & Serialization",
    excerpt: "Mendefinisikan API Retrofit, memetakan DTO JSON, dan membungkus hasil jaringan secara aman.",
    category: "Kotlin",
    level: "Advanced",
    tags: ["Kotlin", "Retrofit", "Networking", "Android"],
    date: "2026-12-24",
    readTime: "7 mnt",
    lang: "kotlin",
    objectives: [
      "Mendefinisikan endpoint Retrofit memakai suspend function.",
      "Memetakan respons JSON ke data class DTO dengan anotasi serialization.",
      "Membungkus pemanggilan jaringan di repository dan menangani kegagalannya."
    ],
    concept: "Retrofit mengubah interface beranotasi menjadi implementasi HTTP client saat runtime. Dengan suspend function, pemanggilan jaringan berjalan asinkron di Dispatchers.IO sehingga tidak memblokir main thread Android, sementara kotlinx.serialization mengubah JSON menjadi data class type-safe.",
    syntax: `interface Api {
    @GET("tracks")
    suspend fun getTracks(): List<TrackDto>
}`,
    code: `import kotlinx.serialization.Serializable
import retrofit2.http.GET
import java.io.IOException

@Serializable
data class TrackDto(val id: Int, val title: String)

interface TrackApi {
    @GET("tracks")
    suspend fun getTracks(): List<TrackDto>
}

class TrackRepository(private val api: TrackApi) {
    suspend fun load(): Result<List<TrackDto>> =
        try {
            Result.success(api.getTracks())
        } catch (e: IOException) {
            Result.failure(e)
        }
}`,
    explanation: "Anotasi @GET terhubung ke path tracks relatif terhadap base URL Retrofit. Repository memanggil api.getTracks() dan mengubah sukses atau gagal menjadi Result agar ViewModel dapat menampilkan state yang sesuai.",
    output: "GET /tracks -> 200 OK -> [TrackDto(id=1, title=Night Drive)]",
    usage: "Aplikasi musik yang mengambil daftar lagu, berita, atau profil pengguna dari REST API.",
    mistake: "Memanggil API langsung dari Composable atau menyimpan token sensitif di kode sumber serta mencatat body respons berisi data pribadi ke log.",
    bestPractice: "Sediakan instance Retrofit lewat dependency injection, gunakan OkHttp interceptor untuk autentikasi, dan bedakan kegagalan jaringan dari pembatalan coroutine.",
    exercise: "Tambahkan endpoint GET tracks/{id} dengan @Path dan method repository untuk mengambil satu lagu berdasarkan ID.",
    officialUrl: "https://square.github.io/retrofit/",
    officialLabel: "Retrofit Official Documentation",
    youtubeUrl: "https://www.youtube.com/results?search_query=Android+Kotlin+Retrofit+serialization+tutorial",
    youtubeChannel: "Philipp Lackner",
    relatedTopics: ["Coroutines dan Flow", "Android Architecture dan Unit Testing", "Jetpack Compose Dasar"]
  })
];
