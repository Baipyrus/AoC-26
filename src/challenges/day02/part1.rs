use crate::registry::Challenge;

const PATTERN: &'static str = "roygbv";
const LENGTH: i32 = PATTERN.len() as i32;

/// Calculate the distance traveled by the robot given a sequence of instructions.
///
/// The robot starts at position 0 and processes each character as a jump instruction.
/// The jump amount depends on the current position in the circular pattern and
/// the target position indicated by the instruction character.
fn solve(input: &str) {
    let mut index: i32 = 0;

    for char in input.chars() {
        let next = match PATTERN.find(char) {
            Some(pos) => pos as i32,
            None => continue,
        };
        let wrapped = index % LENGTH;

        // - If next > wrapped: jump forward (next - wrapped)
        // - If next < wrapped: jump backward wrapping around (LENGTH - wrapped + next)
        // - If next == wrapped: full circle (LENGTH)
        let jump = ((next - wrapped + LENGTH - 1) % LENGTH) + 1;
        index = index.saturating_add(jump);
    }

    println!("Robot traveled a distance of {index}");
}

inventory::submit! {Challenge { name: "d02p1", exec: solve }}
