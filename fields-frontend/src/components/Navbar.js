// import React, { useState} from "react";
// import "./Navbar.css";
// import MenuIcon from '@mui/icons-material/Menu';
// import CloseIcon from '@mui/icons-material/Close';
// import AccountCircleIcon from '@mui/icons-material/AccountCircle';


// export default function Navbar() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false)
//   // const [isMenuClosed, setIsMenuClosed] = useState(false)
//   console.log(isMenuOpen)
//   const toggleMenu = () => {
//     setIsMenuOpen(!isMenuOpen)
//   };

//   // const closeMenu = () => {
//   //   setIsMenuClosed(true)
//   // }

  

//   const customStyle = { display: "" }
//   if (isMenuOpen) {
//     customStyle.display = "flex"
//   } else {
//     customStyle.display = "none"
//   };

//   return (
//     <div className="navigation">
//       <nav className="navbar">
//         <div className="brand_logo">
//           <h2>
//             <a href="#">AthleteLink</a>
//           </h2>
//         </div>
//         <div className="close_button">
//           {/* <CloseIcon onClick={closeMenu} fontSize="large" /> */}
//         </div>
//         <div className="menu_icon" onClick={toggleMenu}>
//           <MenuIcon sx={{ "&:hover": { color: "black" }, fontSize: 50, color: "white" }} />
//         </div>
//         {/* Testing */}
//         <ul className="links_test" style={customStyle}>
//           <li>
//             <a href="#">Fields</a>
//           </li>
//           <li>
//             <a href="#">Feed</a>
//           </li>
//           <li>
//             <a href="#">Schedule</a>
//           </li>
//           <li>
//             <a href="#">About</a>
//           </li>
//           <li>
//             <a href="#">Account</a>
//           </li>
//         </ul>
//         {/* Testing End */}
//         <div className="nav_links">
//           <div className="opacity">
//             <div className="block_links">
//               <ul className="links_nav">
//                 <li>
//                   <a href="#">Fields</a>
//                 </li>
//                 <li>
//                   <a href="#">Feed</a>
//                 </li>
//                 <li>
//                   <a href="#">Schedule</a>
//                 </li>
//                 <li>
//                   <a href="#">About</a>
//                 </li>
//                 <li className="account" style={{ float: "right" }}>
//                   <span href="#"><AccountCircleIcon sx={{ "&:hover": { color: "black" }, color: "white", fontSize: 40 }} /></span>
//                 </li>
//               </ul>
//             </div>
//           </div>
//         </div>
//       </nav>
//     </div>
//   )
// };
