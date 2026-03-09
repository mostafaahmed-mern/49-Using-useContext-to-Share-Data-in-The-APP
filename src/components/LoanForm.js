// LoanForm.jsx
import "../loanformstylee.css";
import Modal from "./Modal";
import { useState } from "react";
import MyComponent from "./MyComonent";
import { loaninputcontext } from "../context/loanforminputcontext";
import { userContext } from "../context/Usercontext";
import { useContext } from "react";

export default function LoanForm() {
  //    context اللي عملناه في Usercontext عشان تجيب بيانات المستخدم
  const userData = useContext(userContext);

  const initialName = userData.name;

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [loanInputs, setLoanInputs] = useState({
    name: initialName,
    phone: "",
    age: "",
    isEmployee: false,
    salary: "",
  });

  const btnIsDisabled =
    !loanInputs.name ||
    !loanInputs.phone ||
    !loanInputs.age ||
    !loanInputs.salary;

  function handleSubmit(e) {
    e.preventDefault();
    setIsModalVisible(true);
  }

  function handlePageClick() {
    if (isModalVisible) setIsModalVisible(false);
  }

  // ✅ الأفضل تستخدم النسخة الآمنة اللي تعتمد على prev عشان تتجنب مشاكل الـ stale state
  function handlePhoneInput(value) {
    setLoanInputs((prev) => ({ ...prev, phone: value }));
  }

  function handleAgeInput(value) {
    setLoanInputs((prev) => ({ ...prev, age: value }));
  }

  function handleNameInput(value) {
    setLoanInputs((prev) => ({ ...prev, name: value }));
  }

  function handleEmployeeChange(checked) {
    setLoanInputs((prev) => ({ ...prev, isEmployee: checked }));
  }

  function handleSalaryChange(value) {
    setLoanInputs((prev) => ({ ...prev, salary: value }));
  }

  return (
    <div className="page" onClick={handlePageClick}>
      <div className="card" onClick={(e) => e.stopPropagation()}>
        <h1 className="title">Request a Loan</h1>

        {/* استخدمنا البيانات اللي جايه من الـ context عشان نرحب بالمستخدم */}
        <h2 className="subtitle">Welcome, {userData.name}!</h2>
        <p className="subtitle">Fill the form below to apply for a loan.</p>

        <form className="form" onSubmit={handleSubmit}>
          <loaninputcontext.Provider
            value={{
              labelTitle: "Name",
              handleChange: handleNameInput,
              inputValue: loanInputs.name,
              id: "name",
              title: "Name",
              placeholder: "Enter your name",
            }}
          >
            <MyComponent />
          </loaninputcontext.Provider>
          <loaninputcontext.Provider
            value={{
              labelTitle: "Phone Number",
              handleChange: handlePhoneInput,
              inputValue: loanInputs.phone,
              id: "phone",
              title: "Phone Number",
              placeholder: "Enter your phone number",
            }}
          >
            {" "}
            <MyComponent />
          </loaninputcontext.Provider>
          <loaninputcontext.Provider
            value={{
              id: "age",
              title: "Age",
              placeholder: "Enter your age",
              labelTitle: "Age",
              handleChange: handleAgeInput,
              inputValue: loanInputs.age,
            }}
          >
            <MyComponent />
          </loaninputcontext.Provider>

          <div className="switch-row">
            <span className="switch-label">Are you an employee?</span>
            <input
              type="checkbox"
              checked={loanInputs.isEmployee}
              onChange={(e) => handleEmployeeChange(e.target.checked)}
            />
          </div>

          <div className="field">
            <label htmlFor="salary">Salary</label>
            <select
              id="salary"
              value={loanInputs.salary}
              onChange={(e) => handleSalaryChange(e.target.value)}
            >
              <option value="" disabled>
                Select your salary range
              </option>
              <option value="0-5000">0-5000</option>
              <option value="5000-10000">5000-10000</option>
              <option value="10000-15000">10000-15000</option>
              <option value="15000+">15000+</option>
            </select>
          </div>

          <button
            className="btn"
            id={btnIsDisabled ? "disabled" : "enabled"}
            type="submit"
            disabled={btnIsDisabled}
          >
            Submit <span className="arrow"></span>
          </button>
        </form>
      </div>

      {/* امنع الضغط جوه المودال يقفل الصفحة */}
      <div onClick={(e) => e.stopPropagation()}>
        <Modal
          isVisible={isModalVisible}
          onClose={() => setIsModalVisible(false)}
        />
      </div>
    </div>
  );
}
