pub struct Challenge {
    pub name: &'static str,
    pub exec: fn(&str),
}

inventory::collect!(Challenge);
