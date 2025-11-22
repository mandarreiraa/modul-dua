import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Display from "./display";
import ButtonGrid from "./buttongrid";

export default function CalculatorPage() {
  const navigate = useNavigate();

  // CEGAH AKSES TANPA TOMBOL
  useEffect(() => {
    const allowed = sessionStorage.getItem("allowedToCalculator");
    console.log("READ SESSION:", allowed);

    if (allowed !== "true") {
      navigate("/", { replace: true });
    }

    // ❗ removeItem DIHAPUS
    // karena bikin kalkulator langsung balik lagi ke Home
  }, [navigate]);

  const [displayValue, setDisplayValue] = useState("0");
  const [operator, setOperator] = useState(null);
  const [firstValue, setFirstValue] = useState(null);
  const [waitingForSecond, setWaitingForSecond] = useState(false);

  function inputDigit(digit) {
    if (waitingForSecond) {
      setDisplayValue(digit === "." ? "0." : digit);
      setWaitingForSecond(false);
    } else {
      if (displayValue === "0" && digit !== ".") {
        setDisplayValue(digit);
      } else {
        if (digit === "." && displayValue.includes(".")) return;
        setDisplayValue(displayValue + digit);
      }
    }
  }

  function handleOperator(nextOperator) {
    const inputValue = parseFloat(displayValue);

    if (operator && waitingForSecond) {
      setOperator(nextOperator);
      return;
    }

    if (firstValue == null) {
      setFirstValue(inputValue);
    } else if (operator) {
      const result = performCalculation(firstValue, inputValue, operator);
      setFirstValue(result);
      setDisplayValue(String(result));
    }

    setWaitingForSecond(true);
    setOperator(nextOperator);
  }

  function performCalculation(a, b, op) {
    if (op === "+") return a + b;
    if (op === "-") return a - b;
    if (op === "*") return a * b;
    if (op === "/") return b === 0 ? "Error" : a / b;
    return b;
  }

  function clearAll() {
    setDisplayValue("0");
    setFirstValue(null);
    setOperator(null);
    setWaitingForSecond(false);
  }

  function toggleSign() {
    if (displayValue === "0") return;
    setDisplayValue(
      displayValue.startsWith("-")
        ? displayValue.slice(1)
        : "-" + displayValue
    );
  }

  function handlePercent() {
    setDisplayValue(String(parseFloat(displayValue) / 100));
  }

  function handleEquals() {
    if (operator == null || firstValue == null) return;
    const inputValue = parseFloat(displayValue);
    const result = performCalculation(firstValue, inputValue, operator);
    setDisplayValue(String(result));
    setFirstValue(null);
    setOperator(null);
    setWaitingForSecond(false);
  }

  function onButtonPress(label) {
    if (!isNaN(label)) return inputDigit(label);

    switch (label) {
      case ".":
        return inputDigit(".");
      case "AC":
        return clearAll();
      case "+/-":
        return toggleSign();
      case "%":
        return handlePercent();
      case "=":
        return handleEquals();
      case "+":
      case "-":
      case "*":
      case "/":
        return handleOperator(label);
      default:
        break;
    }
  }

  return (
    <div className="min-h-screen bg-red-950 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-red-900 rounded-xl shadow-2xl border border-red-700">
        <Display value={displayValue} />
        <div className="p-4">
          <ButtonGrid onButtonPress={onButtonPress} />
        </div>
      </div>
    </div>
  );
}
