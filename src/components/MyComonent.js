// MyComonent.jsx (أو MyComponent.jsx حسب اسم الملف عندك)
import { useContext } from "react";
import { loaninputcontext } from "../context/loanforminputcontext";
// مسحت البروبيرتيز اللي كانت في الـ
// value في الـ Provider عشان نستخدمها من خلال الـ context داخل MyComponent
export default function MyComponent() {
  const myInputcontext = useContext(loaninputcontext);
  // console.log("Context value in MyComponent:", context); // للتأكد من أن السياق يتم توفيره بشكل صحيح
  return (
    <div className="field">
      <label htmlFor={myInputcontext.id}>{myInputcontext.labelTitle}</label>
      <input
        id={myInputcontext.id}
        placeholder={myInputcontext.placeholder}
        type={myInputcontext.type}
        value={myInputcontext.inputValue}
        onChange={(e) => myInputcontext.handleChange(e.target.value)}
      />
    </div>
  );
}
