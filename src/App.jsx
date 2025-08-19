import { useFormStatus } from "react-dom";

function App() {
  const handleSubmit = async () => {
    await new Promise((res) => setTimeout(res, 2000));
    console.log("submit");
  };

  const CustomerForm = () => {
    const { pending } = useFormStatus();

    return (
      <div>
        <label htmlFor="name">Name</label>
        <input type="text" name="name" id="name" />
        <br />
        <br />
        <label htmlFor="password">Password</label>
        <input type="text" name="password" id="password" />
        <br />
        <br />
        <button disabled={pending}>
          {pending ? "Submitting..." : "Submit"}
        </button>
      </div>
    );
  };

  return (
    <>
      <h1>Hello</h1>
      <form action={handleSubmit}>
        <CustomerForm />
      </form>
    </>
  );
}

export default App;
