export default async function UsersServer() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await res.json();

  return (
    <div className="container">
      <h1 style={{ textAlign: "center" }}>Users (Server Side)</h1>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
          </tr>
        </thead>

        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}



// 🔥 SERVER-SIDE FETCHING (App Router - Modern Next.js)

// In Next.js (App Router), components are SERVER by default.
// So we can directly use async/await and fetch data here.

// This runs on the SERVER before the page is sent to the browser.
// 👉 Faster initial load
// 👉 Better for SEO

// ❗ No need for:
// - useEffect ❌
// - useState ❌
// - "use client" ❌

// ⚠️ OLD METHOD (for knowledge only):
// Earlier, Next.js used getServerSideProps (Pages Router).
// Now we use async components instead (modern approach).


// “Earlier we used getServerSideProps,
// now Next.js made it simpler — just use async function”




// “Next.js automatically gives you a backend server — you just write code.”











// 🔥 Example

// Express way ❌

// app.get("/users", (req, res) => {
//   res.json(data);
// });


// Next.js way ✅

// // app/api/users/route.js
// export async function GET() {
//   return Response.json({ message: "Hello" });
// }