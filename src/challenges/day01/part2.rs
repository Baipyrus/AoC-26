use crate::registry::Challenge;
use std::collections::BTreeMap;

pub fn solve(input: &str) {
    let mut counts: BTreeMap<i64, usize> = BTreeMap::new();

    for line in input.lines() {
        let id = line.parse::<i64>().expect("Invalid ID in input!");
        *counts.entry(id).or_insert(0) += 1;
    }

    let mut sorted: Vec<_> = counts.iter().collect();
    sorted.sort_by(|a, b| a.1.cmp(b.1).then_with(|| a.0.cmp(b.0)));

    let product: i64 = sorted.iter().take(3).map(|(id, _)| *id).product();
    println!("Product of least common IDs is {product}");
}

inventory::submit! {Challenge { name: "d01p2", exec: solve }}
