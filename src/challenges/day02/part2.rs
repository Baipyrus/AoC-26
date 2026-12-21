use crate::registry::Challenge;

const PATTERN: &'static str = "roygbv";
const IMPORTANCE: &'static str = "oygbvr";
// Pattern positions: r=5, o=0, y=1, g=2, b=3, v=4
// Distance from 'r' (position 5): r=1, v=5, b=4, g=3, y=2, o=6
const LENGTH: i32 = PATTERN.len() as i32;

/// Sort instructions by importance: furthest jumps first
/// Starting from 'r', we want to jump to the furthest 'r' first,
/// then the furthest 'v', 'b', 'g', 'y', 'o'
fn reorder_by_importance(input: &str) -> String {
    let mut chars: Vec<char> = input.chars().filter(|c| IMPORTANCE.contains(*c)).collect();
    chars.sort_by(|a, b| {
        IMPORTANCE
            .find(*b)
            .unwrap_or_default()
            .cmp(&IMPORTANCE.find(*a).unwrap_or_default())
    });
    chars.into_iter().collect()
}

/// Otherwise, we proceed the same as we did in part 1.
fn solve(input: &str) {
    let mut index: i32 = 0;

    for char in reorder_by_importance(input).chars() {
        let next = match PATTERN.find(char) {
            Some(pos) => pos as i32,
            None => continue,
        };
        let wrapped = index % LENGTH;

        let jump = ((next - wrapped + LENGTH - 1) % LENGTH) + 1;
        index = index.saturating_add(jump);
    }

    println!("Robot traveled a distance of {index}");
}

inventory::submit! {Challenge { name: "d02p2", exec: solve }}
