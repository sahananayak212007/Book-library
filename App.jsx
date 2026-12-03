import { useState } from 'react';
import Auth from './Auth.jsx';
import Books from './Books.jsx';

export default function App() {
  const [name, setName] = useState(localStorage.getItem('name'));

  const login = (data) => {
    localStorage.setItem('token', data.token);
    localStorage.setItem('name', data.name);
    setName(data.name);
  };
  const logout = () => {
    localStorage.clear();
    setName(null);
  };

  return (
    <main>
      <h1>📚 Book Library</h1>
      {name ? (
        <>
          <p>Hi {name} <button onClick={logout}>Logout</button></p>
          <Books />
        </>
      ) : (
        <Auth onLogin={login} />
      )}
    </main>
  );
}
