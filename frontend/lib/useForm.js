import { useState } from 'react';

export default function useForm(initialState = {}) {
  // Create a state object for our inputs
  const [inputs, setInputs] = useState(initialState);

  function handleChange(e) {
    let { value, name, type } = e.target; // e.target is de input
    if (type === 'number') {
      value = parseInt(value);
    }
    if (type === 'file') {
      [value] = e.target.files; // Give us the first thing out of e.target.files and stick that thing into the value | [] destructurises the value
      console.log([value]);
    }
    // Hier gebruiken we niet e.target.value want state gaat hier een object zijn met meerdere values binnenin
    // Bijvoorbeeld
    // {
    //   name: "nino",
    //   description: "nice shoes",
    //   price: 1000
    // }
    setInputs({
      // Copy existing state
      // Using dynamic variables to set it to the correct value
      //    we can't do this f.e name: e.target.value because what if it is the price input that changes?
      ...inputs,
      [name]: value,
    });
  }
  function resetForm() {
    setInputs(initialState);
  }
  function clearForm() {
    const blankState = Object.fromEntries(
      Object.entries(inputs).map(([key, value]) => [key, ''])
    );
    setInputs(blankState);
  }
  // return the things we want to surface from this custom hook
  return {
    inputs,
    handleChange,
    resetForm,
    clearForm,
  };
}
