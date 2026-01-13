import React from "react";

const NavBar = () => {
  return (
    <div className="flex items-center justify-between">
      <div>
        <h1 className="font-bold text-2xl">CS — Ticket System</h1>
      </div>
      <div className="flex items-center justify-between gap-10">
        <div>
          <ul className="flex items-center justify-between gap-5 text-black">
            <li>Home</li>
            <li>FAQ</li>
            <li>Changelog</li>
            <li>Blog</li>
            <li>Download</li>
            <li>Contact</li>
          </ul>
        </div>
        <div>
          <button class="bg-gradient-to-r from-[#6366f1] to-[#a855f7] text-white px-6 py-3 rounded-md font-medium">
            + In Progress
          </button>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
