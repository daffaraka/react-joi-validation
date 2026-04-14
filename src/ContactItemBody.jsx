import React from "react";

function ContactItemBody({ name, tag }) {
  return (
    <div className="contact-item__body flex flex-col min-w-0">
      <h3 className="contact-item__title text-base sm:text-lg font-semibold text-gray-800 dark:text-white truncate">
        {name}
      </h3>
      <p className="contact-item__username text-sm text-purple-500 dark:text-purple-400 truncate">
        @{tag}
      </p>
    </div>
  );
}

export default ContactItemBody;
