use axum::{
    extract::{DefaultBodyLimit, State},
    http::{header::CONTENT_TYPE, HeaderValue, Method, StatusCode},
    routing::get,
    Json, Router,
};
use serde::{Deserialize, Serialize};
use std::{
    fs,
    path::PathBuf,
    sync::{Arc, Mutex},
};
use tower_http::cors::CorsLayer;

#[derive(Debug, Clone, Serialize, Deserialize)]
struct AnalyticsEvent {
    #[serde(rename = "type")]
    event_type: String,
    path: Option<String>,
    slug: Option<String>,
    category: Option<String>,
    query: Option<String>,
    results: Option<u64>,
    ts: String,
    cid: Option<String>,
}

struct AppState {
    events: Mutex<Vec<AnalyticsEvent>>,
    file_path: PathBuf,
}

const MAX_EVENTS: usize = 1000;
const MAX_FIELD_LEN: usize = 256;

fn is_valid_opt(val: &Option<String>) -> bool {
    val.as_ref().map(|s| s.len() <= MAX_FIELD_LEN).unwrap_or(true)
}

fn is_valid_event(ev: &AnalyticsEvent) -> bool {
    let valid_type = matches!(ev.event_type.as_str(), "page_view" | "doc_view" | "search");
    let valid_ts = !ev.ts.is_empty() && ev.ts.len() <= 64;
    valid_type
        && valid_ts
        && is_valid_opt(&ev.path)
        && is_valid_opt(&ev.slug)
        && is_valid_opt(&ev.category)
        && is_valid_opt(&ev.query)
        && is_valid_opt(&ev.cid)
}

fn load_events(path: &PathBuf) -> Vec<AnalyticsEvent> {
    fs::read_to_string(path)
        .ok()
        .and_then(|raw| serde_json::from_str(&raw).ok())
        .unwrap_or_default()
}

fn save_events(path: &PathBuf, events: &[AnalyticsEvent]) {
    if let Ok(json) = serde_json::to_string(events) {
        let _ = fs::write(path, json);
    }
}

async fn health() -> &'static str {
    "ok"
}

async fn get_events(State(state): State<Arc<AppState>>) -> Json<Vec<AnalyticsEvent>> {
    let guard = state.events.lock().unwrap();
    Json(guard.clone())
}

async fn post_event(
    State(state): State<Arc<AppState>>,
    Json(payload): Json<AnalyticsEvent>,
) -> StatusCode {
    if !is_valid_event(&payload) {
        return StatusCode::BAD_REQUEST;
    }
    let mut guard = state.events.lock().unwrap();
    guard.insert(0, payload);
    if guard.len() > MAX_EVENTS {
        guard.truncate(MAX_EVENTS);
    }
    save_events(&state.file_path, &guard);
    StatusCode::CREATED
}

#[tokio::main]
async fn main() {
    let file_path = PathBuf::from("events.json");
    let state = Arc::new(AppState {
        events: Mutex::new(load_events(&file_path)),
        file_path,
    });

    let origins = [
        HeaderValue::from_static("http://localhost:5173"),
        HeaderValue::from_static("http://127.0.0.1:5173"),
    ];

    let cors = CorsLayer::new()
        .allow_origin(origins)
        .allow_methods([Method::GET, Method::POST])
        .allow_headers([CONTENT_TYPE]);

    let app = Router::new()
        .route("/api/health", get(health))
        .route("/api/events", get(get_events).post(post_event))
        .layer(DefaultBodyLimit::max(8 * 1024))
        .layer(cors)
        .with_state(state);

    let listener = tokio::net::TcpListener::bind("127.0.0.1:3001").await.unwrap();
    println!("backend aman jalan di http://127.0.0.1:3001");
    axum::serve(listener, app).await.unwrap();
}
