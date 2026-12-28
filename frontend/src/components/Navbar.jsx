import React, { useEffect } from 'react';
import SearchBar from './SearchBar';

const Navbar = ({ backendConnected, search }) => {
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        document.querySelector('.topbar input')?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  return (
    <header className="topbar">
      <SearchBar {...search} />
      <span className={backendConnected ? 'status on' : 'status'}>
        {backendConnected ? 'C++ API online' : 'C++ API offline'}
      </span>
    </header>
  );
};

export default Navbar;
