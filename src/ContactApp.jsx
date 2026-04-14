import React from "react";
import ContactList from "./ContactList";
import { getData } from "./utils/data";
import ContactInput from "./ContactInput";

class ContactApp extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      contacts: getData(),
    };

    this.onDeleteHandler = this.onDeleteHandler.bind(this);
  }

  onDeleteHandler(id) {
    const contacts = this.state.contacts.filter((contact) => contact.id !== id);
    this.setState({ contacts });
  }


  onAddContactHandler({ name, tag }) {
    this.setState((prevState) => {
      return {
        contacts: [
          ...prevState.contacts,
          {
            id: +new Date(),
            name,
            tag,
            imageUrl: '/images/default.jpg',
          }
        ]
      }
    });
  }

  render() {
    return (
      <div className="contact-app">


        <div className="min-h-screen bg-gray-50 dark:bg-gray-700 px-4 py-8">
          <h1>Aplikasi Kontak</h1>
          <div className="max-w-full mx-auto">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 dark:text-white mb-6 text-center">
              Daftar Kontak
            </h1>
            <h2>Tambah Kontak</h2>
            <ContactInput addContact={this.onAddContactHandler.bind(this)} />
            <ContactList
              contacts={this.state.contacts}
              onDelete={this.onDeleteHandler}

            />
          </div>
        </div>
      </div>




    );
  }
}

export default ContactApp;

