تمام—خلّيني أطبّق نفس الشرح على كودك **حرفيًا** وبالترتيب اللي React بيشتغل بيه.

## 0) مين الـ Parent ومين الـ Child؟

* **LoanForm** = الـ **Parent** (المصدر الأساسي للبيانات)
* **MyComponent** = الـ **Child** (مجرد input + label)

---

## 1) الـ state في الـ Parent: `loanInputs`

عندك في LoanForm:

```js
const [loanInputs, setLoanInputs] = useState({
  name: "",
  phone: "",
  age: "",
  isEmployee: false,
  salary: "",
});
```

ده معناه:

* `loanInputs` = “الدفتر” اللي ماسك كل القيم (name/phone/age...)
* `setLoanInputs` = الدالة اللي بتعدّل الدفتر ده

✅ إذًا: **القيم الرسمية** كلها موجودة في `loanInputs`.

---

## 2) إزاي الـ Parent بيبعت value للـ Child؟

مثلاً حقل الاسم:

```jsx
<MyComponent
  title="Name"
  value={loanInputs.name}
  handleChange={handleNameInput}
/>
```

هنا الـ Parent بعت 3 props:

1. `title="Name"`
   ده مجرد نص هيتعرض في `<label>`

2. `value={loanInputs.name}`
   دي **القيمة اللي في state** حاليًا.
   يعني: “يا Child، قيمة الـ input = اللي مخزنة عندي في الدفتر”

3. `handleChange={handleNameInput}`
   دي دالة من الـ Parent هتتنده لما المستخدم يكتب.

نفس الكلام للـ Phone والـ Age.

---

## 3) في الـ Child بيستخدم إيه؟

في MyComponent:

```jsx
export default function MyComponent({ title, value, handleChange }) {
  return (
    <div className="field">
      <label>{title}</label>
      <input
        value={value}
        onChange={(e) => handleChange(e.target.value)}
      />
    </div>
  );
}
```

### (أ) `<label>{title}</label>`

بيعرض اسم الحقل اللي جاي من Parent.

### (ب) `value={value}`

دي أهم سطر:

* معناها: “قيمة input دي مش من عندي… دي جاية من Parent”
* يبقى الـ input **controlled** (متحكم فيه)

✅ إذًا: الـ Child “بياخد القيمة على طول” من الـ Parent ويعرضها.

### (ج) `onChange={(e) => handleChange(e.target.value)}`

لما المستخدم يكتب:

* `e.target.value` = القيمة الجديدة اللي المستخدم كتبها
* `handleChange(...)` = دالة جاية من Parent

يعني الـ Child بيقول للـ Parent:

> “خد القيمة الجديدة دي وخزّنها عندك”

---

## 4) طب `handleNameInput(value)` دي “value تبع مين”؟

بص على الدالة في الـ Parent:

```js
function handleNameInput(value) {
  setLoanInputs({ ...loanInputs, name: value });
}
```

هنا **value دي جاية من الـ Child** (اللي المستخدم كتبها).

يعني لما المستخدم يكتب “Mostafa”:

* Child يعمل: `handleChange("Mostafa")`
* وفي الحالة دي `handleChange` هي نفسها `handleNameInput`
* فيشتغل:

  ```js
  setLoanInputs({ ...loanInputs, name: "Mostafa" })
  ```

وبكده:

* state تتحدث
* LoanForm يعمل re-render
* ويبعت للـ Child قيمة جديدة:

  ```jsx
  value={loanInputs.name}
  ```

  اللي أصبحت “Mostafa”

✅ إذًا القيمة **بتروح وتيجي** كده:

* Parent → Child (للعرض)
* Child → Parent (عند التغيير)
* Parent → Child (بعد التحديث)

---

## 5) ليه بتعمل `{ ...loanInputs, name: value }` ؟

دي نقطة مهمة جدًا:

`loanInputs` object فيه كذا حاجة (name, phone, age, ...)

وأنت عايز تغيّر **حاجة واحدة فقط** وتسيب الباقي زي ما هو.

* `...loanInputs` معناها: “انسخ كل القيم القديمة”
* `name: value` معناها: “بس غيّر name للقيمة الجديدة”

لو ما عملتش كده وكتبت:

```js
setLoanInputs({ name: value })
```

هتضيع باقي الحقول (phone/age/...) لأنك استبدلت الـ object كله.

---

## 6) نفس المنطق للـ Phone والـ Age

### Phone

```js
function handlephoneInput(value) {
  setLoanInputs({ ...loanInputs, phone: value });
}
```

### Age

```js
function handleAgeInput(value) {
  setLoanInputs({ ...loanInputs, age: value });
}
```

كلهم نفس الفكرة:
**value** = اللي المستخدم كتبه
وتحطه في المكان الصح جوه `loanInputs`.

---

## 7) checkbox و select ليه شكلهم مختلف؟

### checkbox

```jsx
onChange={(e) =>
  setLoanInputs({ ...loanInputs, isEmployee: e.target.checked })
}
```

* checkbox مش بيستخدم `value` زي النص
* بيستخدم `checked` (true/false)
* لذلك بنقرأ `e.target.checked`

### select

```jsx
onChange={(e) =>
  setLoanInputs({ ...loanInputs, salary: e.target.value })
}
```

هنا طبيعي `e.target.value`

---

## 8) ملحوظة مهمة جدًا في MyComponent عندك (Bug صغير)

أنت عامل:

```jsx
<input id="phone" placeholder="Enter your phone number" ... />
```

بس أنت بتستخدم نفس MyComponent للـ Name والـ Age كمان
فمش منطقي كلهم `id="phone"` وكلهم نفس placeholder.

الأفضل تخلي MyComponent عام كده:

```jsx
export default function MyComponent({ title, value, handleChange, id, placeholder, type="text" }) {
  return (
    <div className="field">
      <label htmlFor={id}>{title}</label>
      <input
        id={id}
        placeholder={placeholder}
        type={type}
        value={value}
        onChange={(e) => handleChange(e.target.value)}
      />
    </div>
  );
}
```

وبعدين تستدعيه:

```jsx
<MyComponent title="Name" id="name" placeholder="Enter your name" value={loanInputs.name} handleChange={handleNameInput} />
<MyComponent title="Phone Number" id="phone" placeholder="Enter your phone number" value={loanInputs.phone} handleChange={handlephoneInput} />
<MyComponent title="Age" id="age" placeholder="Enter your age" value={loanInputs.age} handleChange={handleAgeInput} type="number" />
```

---

## جملة واحدة تحفظها

**القيمة بتتخزن في الـ Parent (useState)، والـ Child بياخدها يعرضها، ولما المستخدم يغيرها الـ Child يبعت القيمة الجديدة للـ Parent عشان يحدث الـ state.**

لو تحب، أشرح لك نفس الفكرة كـ “رسمة خطوات” (1→2→3) على مثال كتابة حرف واحد في حقل الاسم.
