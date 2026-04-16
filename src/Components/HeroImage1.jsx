// import React from "react";
// import { HeroImage } from "../Static/Service.Static";
// import { Link } from "react-router-dom";

// const HeroImage1 = () => {
//   return (
//     <div className="hero hero-slider">
//       <div className="hero-slider-layout1">
//         <div className="swiper">
//           <div className="swiper-wrapper">
//             {HeroImage.map((item, index) => (
//               <div className="swiper-slide" key={index}>
//                 <div className="hero-slide">
//                   <div className="hero-slider-image">
//                     <img src={item.Image2} alt={item.heading1} />
//                   </div>

//                   <div className="container">
//                     <div className="row align-items-center">
//                       <div className="col-lg-7">
//                         <div className="hero-content">
//                           <div className="section-title">
//                             <h1>{item.heading1}</h1>
//                           </div>
//                           <div className="hero-content-body">
//                             <p>{item.paragraph1}</p>
//                           </div>

//                           <div className="hero-content-footer">
//                             <Link to="/ServicesPage" className="btn-default">
//                               Our Services
//                             </Link>
//                             <Link
//                               to="/ContactUs"
//                               className="btn-default btn-border"
//                             >
//                               Contact Now
//                             </Link>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>

//           <div className="hero-button-prev"></div>
//           <div className="hero-button-next"></div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default HeroImage1;
