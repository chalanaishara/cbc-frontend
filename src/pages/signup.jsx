export default function SignupPage() {
  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      <h1>Signup</h1>

      <form style={{ display: "inline-block", marginTop: "20px" }}>
        <div>
          <input
            type="text"
            placeholder="Enter Name"
            style={{ padding: "10px", margin: "10px", width: "250px" }}
          />
        </div>

        <div>
          <input
            type="email"
            placeholder="Enter Email"
            style={{ padding: "10px", margin: "10px", width: "250px" }}
          />
        </div>

        <div>
          <input
            type="password"
            placeholder="Enter Password"
            style={{ padding: "10px", margin: "10px", width: "250px" }}
          />
        </div>

        <button style={{ padding: "10px 20px", marginTop: "10px" }}>
          Signup
        </button>
      </form>
    </div>
  );
}