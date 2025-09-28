// import React, { useCallback, useContext } from "react";
// import { useTranslation } from "react-i18next";
// import { Link } from "react-router-dom";
// import { mainContext } from "../context/MainContext";

// const languages = [
//   {
//     id: 1,
//     icon: "/uzbekistan-flag.png",
//     text: "uz",
//   },
//   {
//     id: 2,
//     icon: "/united-kingdom-flag.png",
//     text: "en",
//   },
//   {
//     id: 3,
//     icon: "/russia-flag.png",
//     text: "ru",
//   },
// ];

// function Navbar() {
//   const { dispatch } = useContext(mainContext);
//   const { i18n } = useTranslation();

//   const logout = () => {
//     dispatch({ type: "LOGOUT" });
//   };
//   return (
//     <div className="navbar bg-gray-950 shadow-2xl">
//       <div className="container flex justify-between items-center">
//         <Link to="/" className="btn btn-ghost text-xl">
//           FN42
//         </Link>

//         <div className="dropdown dropdown-end">
//           <div tabIndex={0} role="button" className="btn m-1">
//             <img
//               src={languages.find((lang) => lang.text === i18n.language).icon}
//               alt={i18n.language}
//               width={23}
//               height={23}
//             />
//             <span>{i18n.language}</span>
//           </div>
//           <ul
//             tabIndex={0}
//             className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
//           >
//             {languages.map((lang) => {
//               return (
//                 <li key={lang.id}>
//                   <button onClick={() => i18n.changeLanguage(lang.text)}>
//                     <img
//                       src={lang.icon}
//                       alt={lang.text}
//                       width={23}
//                       height={23}
//                     />
//                     <span>{lang.text}</span>
//                   </button>
//                 </li>
//               );
//             })}
//           </ul>
//         </div>

//         <div className="">
//           <div className="flex-none">
//             <div className="dropdown dropdown-end">
//               <div
//                 tabIndex={0}
//                 role="button"
//                 className="btn btn-ghost btn-circle avatar"
//               >
//                 <div className="w-10 rounded-full">
//                   <img
//                     alt="Tailwind CSS Navbar component"
//                     src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
//                   />
//                 </div>
//               </div>
//               <ul
//                 tabIndex={0}
//                 className="menu menu-sm dropdown-content bg-gray-800 rounded-box z-1 mt-3 w-52 p-2 shadow-xl"
//               >
//                 <li>
//                   <button className="justify-between">Profile</button>
//                 </li>
//                 <li>
//                   <button>Settings</button>
//                 </li>
//                 <li>
//                   <button onClick={logout}>Logout</button>
//                 </li>
//               </ul>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Navbar;

import React, { useContext } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { mainContext } from "../context/MainContext";

const languages = [
  { id: 1, icon: "/uzbekistan-flag.png", text: "uz" },
  { id: 2, icon: "/united-kingdom-flag.png", text: "en" },
  { id: 3, icon: "/russia-flag.png", text: "ru" },
];

function Navbar() {
  const { dispatch } = useContext(mainContext);
  const { i18n } = useTranslation();

  const logout = () => {
    dispatch({ type: "LOGOUT" });
  };

  return (
    <div className="navbar bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center px-4">
        <Link
          to="/"
          className="text-2xl font-bold tracking-wider text-white hover:text-indigo-400 transition-colors duration-300"
        >
          FN42
        </Link>

        <div className="flex items-center gap-7 ml-auto">
          <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              className="flex items-center gap-2 px-3 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
            >
              <img
                src={languages.find((lang) => lang.text === i18n.language).icon}
                alt={i18n.language}
                width={20}
                height={20}
                className="rounded-full"
              />
              <span className="uppercase">{i18n.language}</span>
            </div>
            <ul className="dropdown-content menu bg-gray-800 text-white rounded-xl z-10 w-40 p-2 shadow-xl mt-2">
              {languages.map((lang) => (
                <li key={lang.id}>
                  <button
                    onClick={() => i18n.changeLanguage(lang.text)}
                    className="flex items-center gap-2 px-2 py-1 hover:bg-gray-700 rounded-md transition-colors"
                  >
                    <img
                      src={lang.icon}
                      alt={lang.text}
                      width={20}
                      height={20}
                      className="rounded-full"
                    />
                    <span className="uppercase">{lang.text}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle avatar"
            >
              <div className="w-10 rounded-full ring ring-indigo-500 ring-offset-2 ring-offset-gray-900">
                <img
                  alt="user avatar"
                  src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                />
              </div>
            </div>
            <ul className="menu menu-sm dropdown-content bg-gray-800 text-white rounded-xl z-10 mt-3 w-48 p-2 shadow-xl">
              <li>
                <button className="hover:bg-gray-700 rounded-md transition-colors">
                  Profile
                </button>
              </li>
              <li>
                <button className="hover:bg-gray-700 rounded-md transition-colors">
                  Settings
                </button>
              </li>
              <li>
                <button
                  onClick={logout}
                  className="text-red-400 hover:bg-red-500 hover:text-white rounded-md transition-colors"
                >
                  Logout
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
