import useForm from '../lib/useForm';
import Form from './styles/Form';

export default function CreateProduct() {
  // state is reactive so when it changes it'll be updated wherever it's been used
  // curly brackets because we are returning an object from the useForm hook and destructuring the inputs and handleChange values
  const { inputs, handleChange, resetForm, clearForm } = useForm({
    // some default test values
    image: '',
    name: 'nice shoes',
    price: 343434,
    description: 'Good shoes',
  });
  return (
    <Form>
      <fieldset>
        <label htmlFor="image">
          Image
          <input type="file" id="image" name="image" onChange={handleChange} />
        </label>
        <label htmlFor="name">
          Name
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Name"
            value={inputs.name}
            onChange={handleChange}
          />
        </label>
        <label htmlFor="price">
          Price
          <input
            type="number"
            id="price"
            name="price"
            placeholder="Price"
            value={inputs.price}
            onChange={handleChange}
          />
        </label>
        <label htmlFor="description">
          Description
          <textarea
            id="description"
            name="description"
            placeholder="Description"
            value={inputs.description}
            onChange={handleChange}
          />
        </label>
        <button type="submit">+ Add Product</button>
        {/* <button type="button" onClick={resetForm}>
        Reset
      </button>
      <button type="button" onClick={clearForm}>
        Clear
      </button> */}
      </fieldset>
    </Form>
  );
}
