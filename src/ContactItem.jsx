import React from "react";
import ContactItemBody from "./ContactItemBody";
import ContactItemImage from "./ContactItemImage";
import DeleteButton from "./components/DeleteButton";
import Joi from "joi";


const contactItemPropsSchema = Joi.object({
  imageUrl: Joi.string().required(),
  name: Joi.string().required(),
  tag: Joi.string().required(),
  id: Joi.number().required(),
  onDelete: Joi.func().required(),

})

function ContactItem({ imageUrl, name, tag, id, onDelete }) {
  return (
    <div className="contact-item flex items-center gap-4 bg-white dark:bg-gray-800 rounded-2xl shadow-sm hover:shadow-md transition-shadow p-4 border border-gray-100 dark:border-gray-700">
      <ContactItemImage imageUrl={imageUrl} />
      <ContactItemBody name={name} tag={tag} />
      <DeleteButton id={id} onDelete={onDelete} />
    </div>
  );
}

export default ContactItem;
