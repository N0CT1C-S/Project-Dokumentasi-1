use axum::{
    extract::State,
    http::{Method, StatusCode},
    routing::{get, post},
    Json, Router,
};
use serde::{Deserialize, Serialize};
use std::{fs, path::PathBuf, sync::{Arc, Mutex}};
use tower_http::cors::{Any, CorsLayer};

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

    let cors = CorsLayer::new()
        .allow_origin(Any)
        .allow_methods([Method::GET, Method::POST])
        .allow_headers(Any);

    let app = Router::new()
        .route("/api/health", get(health))
        .route("/api/events", get(get_events).post(post_event))
        .layer(cors)
        .with_state(state);

    let listener = tokio::net::TcpListener::bind("0.0.0.0:3001").await.unwrap();
    println!("backend jalan di http://0.0.0.0:3001");
    axum::serve(listener, app).await.unwrap();
}
