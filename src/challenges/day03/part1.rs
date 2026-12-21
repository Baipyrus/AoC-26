use crate::registry::Challenge;

/// Scan the grid for squares of '#' characters.
///
/// The grid is square (width == height). We iterate through all possible
/// square sizes from 2 to width, and for each size, check all possible
/// top-left positions. A square is valid only if all four corners are '#'.
///
/// Loop bounds: size starts at 2 (min square), x/y stop at width - size + 1
/// (so the bottom-right corner doesn't exceed grid bounds).
fn solve(input: &str) {
    let lines: Vec<&str> = input.lines().collect();
    let width = lines[0].len();

    let mut squares = 0;
    for size in 2..=width {
        for y in 0..=width - size {
            for x in 0..=width - size {
                let nx = x + size - 1;
                let ny = y + size - 1;

                if lines[y].as_bytes()[x] == b'#'
                    && lines[y].as_bytes()[nx] == b'#'
                    && lines[ny].as_bytes()[x] == b'#'
                    && lines[ny].as_bytes()[nx] == b'#'
                {
                    squares += 1;
                }
            }
        }
    }

    println!("Counted {squares} squares");
}

inventory::submit! {Challenge { name: "d03p1", exec: solve }}
