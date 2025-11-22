import Button from "./button";

export default function ButtonGrid({ onButtonPress }) {
  const buttons = [
    "AC", "+/-", "%", "/",
    "7", "8", "9", "*",
    "4", "5", "6", "-",
    "1", "2", "3", "+",
    "0", ".", "=",
  ];

  return (
    <div className="grid grid-cols-4 gap-3">
      {buttons.map((btn, index) => (
        <Button key={index} label={btn} onClick={onButtonPress} />
      ))}
    </div>
  );
}
