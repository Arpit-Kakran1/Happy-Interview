// import React from 'react';

// const TestimonialsSection = () => {
//   return (
//     <section className="testimonials">
//       <div className="testimonials-inner">
//         <div className="testimonials-head">
//           <h3 className="kicker">What Our Customer Say</h3>
//           <h2 className="section-desc gray">Our customers have amazing things to say about us</h2>
//         </div>
//         <div className="testimonial-card">
//           <div className="quote-mark">“</div>
//           <p className="testimonial-text">
//             Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text...
//           </p>
//           <div className="testimonial-meta">
//             <div className="name brown">Jonny Thomas</div>
//             <div className="role gray">Project Manager</div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default TestimonialsSection;
import './testimonial.css'
import React from 'react';

const CustomerTestimonial = () => {
  return (
    <div className="testimonial-section">
      <div className="testimonial-header">
        <h2 className="testimonial-title">
          What <span className="title-highlight">Our Customer</span> Say
        </h2>
        <p className="testimonial-subtitle">
          Our customers has amazing things to say about us
        </p>
      </div>

      <div className="testimonial-container">
        <button className="nav-arrow nav-arrow-left">
          <span>←</span>
        </button>

        <div className="testimonial-card">
          <div className="quote-mark">"</div>

          <p className="testimonial-text">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has
            been the industry's standard dummy text ever since the 1500s, when an unknown printer took a
            galley of type and scrambled it to make a type specimen book. It has survived not only five
            centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was
            popularised in the 1960s with the release of Letraset.....
          </p>

          <div className="customer-info">
            <h4 className="customer-name">Jonny Thomas</h4>
            <p className="customer-title">Project Manager</p>
          </div>
        </div>

        <button className="nav-arrow nav-arrow-right">
          <span>→</span>
        </button>
      </div>
    </div>
  );
};

export default CustomerTestimonial;

