import React from "react";

function ContactItemImage({ imageUrl }) {
  return (
    <div className="contact-item__image">
      <img
        src={imageUrl}
        alt="contact avatar"
        className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover shrink-0 ring-2 ring-purple-200 dark:ring-purple-800"
      />
    </div>
  );
}

export default ContactItemImage;
