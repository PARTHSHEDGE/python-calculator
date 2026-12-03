(() => {
  const valueEl = document.getElementById("value");
  const historyEl = document.getElementById("history");
  const opButtons = document.querySelectorAll('[data-action="operator"]');
  const SYMBOLS = { "+": "+", "-": "−", "*": "×", "/": "÷" };

  let current = "0";     // number being typed
  let previous = null;   // stored left-hand number
  let operator = null;   // pending operator
  let justEvaluated = false;
  let error = false;

  function format(str) {
    if (error) return str;
    if (str.includes("e")) return str;
    const [intPart, decPart] = str.split(".");
    const sign = intPart.startsWith("-") ? "-" : "";
    const digits = intPart.replace("-", "");
    const grouped = digits.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return sign + grouped + (decPart !== undefined ? "." + decPart : "");
  }

  function render() {
    const text = format(current);
    valueEl.textContent = text;
    valueEl.style.fontSize = text.length > 14 ? "1.3rem" : text.length > 10 ? "1.8rem" : "2.4rem";
    historyEl.textContent = operator
      ? `${format(String(previous))} ${SYMBOLS[operator]}`
      : "";
    opButtons.forEach((b) =>
      b.classList.toggle("active", b.dataset.op === operator && current === "0")
    );
  }

  function compute(a, b, op) {
    switch (op) {
      case "+": return a + b;
      case "-": return a - b;
      case "*": return a * b;
      case "/": return b === 0 ? NaN : a / b;
    }
  }

  function clean(n) {
    if (!isFinite(n)) return null;
    return String(parseFloat(n.toPrecision(12)));
  }

  function fail() {
    error = true;
    current = "Cannot divide by 0";
    previous = null;
    operator = null;
  }

  function digit(d) {
    if (error) allClear();
    if (justEvaluated) { current = "0"; justEvaluated = false; }
    if (current.replace(/[-.]/g, "").length >= 15) return;
    current = current === "0" ? d : current + d;
  }

  function decimal() {
    if (error) allClear();
    if (justEvaluated) { current = "0"; justEvaluated = false; }
    if (!current.includes(".")) current += ".";
  }

  function chooseOperator(op) {
    if (error) return;
    if (operator && !justEvaluated && previous !== null && current !== "") {
      const result = clean(compute(parseFloat(previous), parseFloat(current), operator));
      if (result === null) return fail();
      previous = result;
    } else {
      previous = current;
    }
    operator = op;
    current = "0";
    justEvaluated = false;
  }

  function equals() {
    if (error || operator === null || previous === null) return;
    const result = clean(compute(parseFloat(previous), parseFloat(current), operator));
    if (result === null) return fail();
    current = result;
    previous = null;
    operator = null;
    justEvaluated = true;
  }

  function percent() {
    if (error) return;
    const result = clean(parseFloat(current) / 100);
    if (result !== null) current = result;
  }

  function sign() {
    if (error || current === "0") return;
    current = current.startsWith("-") ? current.slice(1) : "-" + current;
  }

  function backspace() {
    if (error) return allClear();
    if (justEvaluated) return;
    current = current.length > 1 && !(current.length === 2 && current.startsWith("-"))
      ? current.slice(0, -1)
      : "0";
  }

  function allClear() {
    current = "0";
    previous = null;
    operator = null;
    justEvaluated = false;
    error = false;
  }

  document.querySelector(".keys").addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    const action = btn.dataset.action;
    if (action === "digit") digit(btn.dataset.digit);
    else if (action === "decimal") decimal();
    else if (action === "operator") chooseOperator(btn.dataset.op);
    else if (action === "equals") equals();
    else if (action === "percent") percent();
    else if (action === "sign") sign();
    else if (action === "backspace") backspace();
    else if (action === "clear") allClear();
    render();
  });

  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key;
    if (/^[0-9]$/.test(k)) digit(k);
    else if (k === ".") decimal();
    else if (["+", "-", "*", "/"].includes(k)) { e.preventDefault(); chooseOperator(k); }
    else if (k === "Enter" || k === "=") { e.preventDefault(); equals(); }
    else if (k === "%") percent();
    else if (k === "Backspace") backspace();
    else if (k === "Escape" || k === "Delete") allClear();
    else return;
    render();
  });

  render();
})();
