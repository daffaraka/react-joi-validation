import React from "react";
import ContactItem from "./ContactItem";

function ContactList({ contacts, onDelete }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {contacts.map((contact) => (
        <ContactItem 
        key={contact.id}
        id={contact.id}
        onDelete={onDelete}
        {...contact} />
      ))}
    </div>
  );
}

export default ContactList;
