use reqwest::header::{COOKIE, HeaderValue};

pub async fn fetch(url: &str) -> Result<String, Box<dyn std::error::Error>> {
    // Get environment variables from dotfile
    let _ = dotenvy::dotenv();
    let session = std::env::var("session")?;

    // Format cookie from sensitive variable
    let mut cookie = HeaderValue::from_str(&format!("session={session}"))?;
    cookie.set_sensitive(true);

    // Initialize HTTP client and send request
    let client = reqwest::Client::new();
    let request = client.get(url).header(COOKIE, cookie).send().await?;

    // Error or parse response as plaintext
    let input = request
        .error_for_status()? // turn 4xx/5xx into an Err
        .text()
        .await?;

    Ok(input)
}
