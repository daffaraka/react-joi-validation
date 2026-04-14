import React from "react";

function DeleteButton({ id, onDelete }) {
  return (
    <button className="contact-item__delete mx-4 bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-md shadow-md" onClick={() => onDelete(id)}>
    
      X Delete
    </button>
  );
}

export default DeleteButton;
