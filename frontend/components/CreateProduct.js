import useForm from '../lib/useForm';

export default function CreateProduct() {
  // state is reactive so when it changes it'll be updated wherever it's been used
  // curly brackets because we are returning an object from the useForm hook and destructuring the inputs and handleChange values
  const { inputs, handleChange, resetForm, clearForm } = useForm({
    // some default test values
    name: 'nice shoes',
    price: 343434,
    description: 'Good shoes',
  });
  return (
    <form>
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
        Price
        <input
          type="text"
          id="description"
          name="description"
          placeholder="Description"
          value={inputs.description}
          onChange={handleChange}
        />
      </label>
      <button type="button" onClick={resetForm}>
        Reset
      </button>
      <button type="button" onClick={clearForm}>
        Clear
      </button>
    </form>
  );
}
