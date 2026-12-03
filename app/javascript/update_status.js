function disableCheckBox(id) {
  const element = document.getElementById(`published_${id}`);
  element.setAttribute("disabled", "disabled");
};

function enableCheckBox(id) {
  const element = document.getElementById(`published_${id}`);
  element.removeAttribute("disabled");
};

async function update_status(id, new_value) {
  const element = document.querySelector(`#assignment_${id}`);
  const check_box = document.querySelector(`#published_${id}`);
  const error_container = document.getElementById("publish-check-box-errors");
  const error_message = "A network error occured. Please try again.";

  const url = `/assignments/${id}/update_status`;
  const headers = {
    "Content-Type": "application/json",
  }
  const params = {
    published: new_value
  }

  disableCheckBox(id);

  await new Promise((resolve) => setTimeout(resolve, 2000));

  try {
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

    error_container.innerHTML = "";
  } catch {
    check_box.checked = !new_value;
    error_container.innerHTML = error_message;
  }
  enableCheckBox(id);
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
