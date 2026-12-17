mod challenges;
mod registry;
mod requests;

use std::{
    io::{self, Write},
    time::Instant,
};

async fn exec(name: &'static str, func: fn(&str)) {
    println!("\n--- Running: {name} ---");

    let Some(day) = name
        .strip_prefix('d')
        .and_then(|s| s.split_once('p'))
        .and_then(|(day, _part)| day.parse::<u8>().ok())
    else {
        eprintln!("Could not parse day from challenge name: {name}");
        return;
    };

    let url = &format!("https://adventofcode.com/2026/day/{day}/input");
    let input = requests::fetch(url).await.unwrap_or_default();

    let start = Instant::now();
    (func)(input.as_str());

    let time = start.elapsed().as_micros();
    println!("--- Time: {time}µs ---");
}

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    // Collect once so we can index into the list by number.
    let mut challenges: Vec<_> = inventory::iter::<registry::Challenge>().collect();

    // Sort by day and part number (d01p1, d01p2, d02p1, etc.)
    challenges.sort_by(|a, b| a.name.cmp(b.name));

    if challenges.is_empty() {
        println!("No challenges registered.");
        return Ok(());
    }

    println!("\n=== Challenges ===\n  0. Quit");
    for (i, c) in challenges.iter().enumerate() {
        println!("  {}. {}", i + 1, c.name);
    }

    loop {
        print!("\nSelect a challenge: ");
        io::stdout().flush().unwrap();

        let mut input = String::new();
        if io::stdin().read_line(&mut input).unwrap_or_default() == 0 {
            break; // EOF (Ctrl+D)
        }
        let input = input.trim();

        if input.eq("0") {
            break;
        }

        match input.parse::<usize>() {
            Ok(n) if (1..=challenges.len()).contains(&n) => {
                let c = challenges[n - 1];
                exec(c.name, c.exec).await;
                break;
            }
            _ => println!("Invalid selection: {input:?}"),
        }
    }

    Ok(())
}
