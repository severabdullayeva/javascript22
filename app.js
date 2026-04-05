let addBtn = document.querySelector(".add");

let tableBody = document.querySelector(".table_body")


addBtn.addEventListener("click", () => {
    createRow();
})


function createRow() {

    let inputs = document.querySelectorAll("input");

    let isValid = Array.from(inputs).every(input => input.value.trim() !== "");

    if (!isValid) {
        alert("Xanaları doldurmamısınız!");
        return;
    }

    let tr = document.createElement("tr");
    let tdIndex = document.createElement("td");
    tdIndex.textContent = tableBody.children.length + 1
    tr.append(tdIndex);


    let fields = ["Ad", "Soyad", "Maas"];

    let cell = [];


    fields.forEach(field => {

        let td = document.createElement("td");

        let input = document.createElement("input");
        input.classList.add("input")

        input.placeholder = field;

        td.append(input);
        tr.append(td);

        cell.push(td);
    })

    let btnTd = document.createElement("td");

    let buttonOne = document.createElement("button");
    let buttonTwo = document.createElement("button");

    buttonOne.textContent = "Sil";
    buttonTwo.textContent = "Yadda saxla";

    buttonOne.classList.add("btn-delete");
    buttonTwo.classList.add("btn-save");


    btnTd.append(buttonOne);
    btnTd.append(buttonTwo);

    tr.append(btnTd);

    tableBody.append(tr);



    buttonOne.addEventListener("click", () => {
        let confirmDelete = confirm("Silmək istəyirsiniz?");

        if (confirmDelete) {
            tr.remove();
            updateIndexes();
        };
    });

    function updateIndexes() {
        let rows = tableBody.querySelectorAll("tr");

        rows.forEach((row, index) => {
            row.children[0].textContent = index + 1;

        });
    }

    let isEditMode = true;

    buttonTwo.addEventListener("click", () => {
        if (isEditMode) {
            cell.forEach(td => {
                let input = td.querySelector("input");
                td.textContent = input.value;
            });
            buttonTwo.textContent = "Deyisklik et";
            isEditMode = false;
        } else {

            cell.forEach(td => {
                let value = td.textContent;

                let input = document.createElement("input");
                input.value = value;

                td.innerHTML = "";
                td.append(input);
            });

            buttonTwo.textContent = "Yadda saxla";
            isEditMode = true;
        };
    });

};


















