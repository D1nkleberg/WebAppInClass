import Sortable from "sortablejs"

function submitSortOrders() {
  const json = getJson();
  const tbody = document.querySelector("#assignments");
  const url = tbody.getAttribute("data-sort-order-url");

  fetch(url, {
    method: "PATCH",
    body: json,
    headers: {
      "Content-Type": "application/json"
    }
  });
};

function getJson() {
  const rows = document.querySelectorAll("#assignments tr");

  const dataArray = Array.from(rows).map(el => ({
    id: el.id,
    sort_order: Array.from(rows).indexOf(el)
  }));

  const jsonString = JSON.stringify(dataArray, null, 2);
  return jsonString
};

var el = document.getElementById('assignments');
var sortable = Sortable.create(el, {
  animation: 150,
  onSort: function (/**Event*/evt) {
    submitSortOrders();
	},
});
