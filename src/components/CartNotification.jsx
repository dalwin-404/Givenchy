import React, { useEffect } from 'react';
import { gsap } from 'gsap';

const CartNotification = ({ isVisible, onClose }) => {
  const notificationRef = React.useRef(null);

  useEffect(() => {
    if (!notificationRef.current) return;

    if (isVisible) {
      // Animate in
      gsap.fromTo(
        notificationRef.current,
        {
          opacity: 0,
          y: -20,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          ease: 'power2.out',
        }
      );

      // Auto close after 3 seconds
      const timer = setTimeout(() => {
        onClose();
      }, 3000);

      return () => clearTimeout(timer);
    } else {
      // Animate out
      gsap.to(notificationRef.current, {
        opacity: 0,
        y: -20,
        duration: 0.3,
        ease: 'power2.in',
      });
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  return (
    <div
      ref={notificationRef}
      className="fixed top-24 left-1/2 transform -translate-x-1/2 z-[130] pointer-events-none"
    >
      <div className="bg-white border border-black px-6 py-4 shadow-lg">
        <p className="text-black text-sm font-medium tracking-wider uppercase whitespace-nowrap">
          Your shopping bag is empty
        </p>
      </div>
    </div>
  );
};

export default CartNotification;

