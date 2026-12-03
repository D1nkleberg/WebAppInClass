async function update_status(id, new_value) {
  const element = document.querySelector(`#assignment_${id}`);

  const url = `/assignments/${id}/update_status`;
  const headers = {
    "Content-Type": "application/json",
  }
  const params = {
    published: new_value
  }

  const response = await fetch(url, {
    method: "PATCH",
    headers: headers,
    body: JSON.stringify(params)
  });

  const json = await response.json();

  if (new_value) {
    element.classList.add("published");
  } else {
    element.classList.remove("published");
  };
};

// Listeners
document.addEventListener("change", (event) => {
  if (event.target.classList.contains("publish-check-box")) {
    const check_box = event.target;
    const id = check_box.id.match(/\d+/)[0];

    console.log(id);
    update_status(id, check_box.checked);
  };
});
