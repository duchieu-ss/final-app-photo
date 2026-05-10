function fetchModel(url) {
  return fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new Error("Fetch error");
      }
      return response.json();
    })
    .catch((err) => {
      console.error(err);
    });
}

export default fetchModel;