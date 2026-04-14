import React from 'react';
import { validateProps, validateProps } from './utils/validation';
import Joi from 'joi';


const contactInputPropsSchema = Joi.object({
  addContact : Joi.func().required(),
})

class ContactInput extends React.Component {
  constructor(props) {
    super(props)

    const validateProps = validateProps(contactInputPropsSchema,props,'ContactInput')

    this.state = {
      name: '',
      tag: '',
      validateProps
    }

    this.onNameChangeEventHandler = this.onNameChangeEventHandler.bind(this);
    this.onTagChangeEventHandler = this.onTagChangeEventHandler.bind(this);
    this.onSubmitEventHandler = this.onSubmitEventHandler.bind(this);
  }

  onNameChangeEventHandler(event) {
    this.setState({ name: event.target.value });
  }

  onTagChangeEventHandler(event) {
    this.setState({ tag: event.target.value });
  }

  onSubmitEventHandler(event) {
    event.preventDefault();
    this.props.addContact(this.state);
  }

  render() {
    return (
      <form className="contact-input bg-white p-4 border-2 rounded-md my-4" onSubmit={this.onSubmitEventHandler}>
        <input type="text" className='mx-3 bg-amber-50 border rounded-sm px-3' placeholder="Nama" value={this.state.name} onChange={this.onNameChangeEventHandler} />
        <input type="text" className='mx-3 bg-amber-50 border rounded-sm px-3' placeholder="Tag" value={this.state.tag} onChange={this.onTagChangeEventHandler} />
        <button type="submit" className='rounded-md bg-blue-500 shadow-md px-3 py-1 text-white hover:bg-gray-700 border'>Tambah</button>
      </form>
    )
  }
}

export default ContactInput;