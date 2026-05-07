function runEngine() {
    if (!isEnabled()) return;

    RULES.forEach(rule => {
        try {
            rule.action();
        } catch {}
    });
}