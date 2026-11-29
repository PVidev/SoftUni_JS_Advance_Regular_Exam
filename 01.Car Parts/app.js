window.addEventListener('load', solve);

function solution() {
    const carModelInput = document.getElementById("car-model");
    const carYearInput = document.getElementById("car-year");
    const partNameInput = document.getElementById("part-name");
    const partNumberInput = document.getElementById("part-number");
    const conditionInput = document.getElementById("condition");

    const nextBtn = document.getElementById("next-btn");

    const infoList = document.querySelector(".info-list");
    const confirmList = document.querySelector(".confirm-list");

    const completeImg = document.getElementById("complete-img");
    const completeText = document.getElementById("complete-text");

    nextBtn.addEventListener("click", (e) => {
        e.preventDefault();

        const carModel = carModelInput.value;
        const carYear = carYearInput.value;
        const partName = partNameInput.value;
        const partNumber = partNumberInput.value;
        const condition = conditionInput.value;

        if (!carModel || !carYear || !partName || !partNumber || !condition) {
            return;
        }

        const yearNumber = Number(carYear);

        if (isNaN(yearNumber) || yearNumber < 1960 || yearNumber > 2025) {
            return;
        }

        completeImg.style.visibility = "hidden";
        completeText.textContent = "";

        const li = document.createElement("li");
        li.className = "part-content";

        const article = document.createElement("article");

        const pModel = document.createElement("p");
        pModel.textContent = `Car Model: ${carModel}`;

        const pYear = document.createElement("p");
        pYear.textContent = `Car Year: ${carYear}`;

        const pPartName = document.createElement("p");
        pPartName.textContent = `Part Name: ${partName}`;

        const pPartNumber = document.createElement("p");
        pPartNumber.textContent = `Part Number: ${partNumber}`;

        const pCondition = document.createElement("p");
        pCondition.textContent = `Condition: ${condition}`;

        article.appendChild(pModel);
        article.appendChild(pYear);
        article.appendChild(pPartName);
        article.appendChild(pPartNumber);
        article.appendChild(pCondition);

        const editBtn = document.createElement("button");
        editBtn.className = "edit-btn";
        editBtn.textContent = "Edit";

        const continueBtn = document.createElement("button");
        continueBtn.className = "continue-btn";
        continueBtn.textContent = "Continue";

        li.appendChild(article);
        li.appendChild(editBtn);
        li.appendChild(continueBtn);

        infoList.appendChild(li);

        carModelInput.value = "";
        carYearInput.value = "";
        partNameInput.value = "";
        partNumberInput.value = "";
        conditionInput.value = "";

        nextBtn.disabled = true;

        editBtn.addEventListener("click", () => {
            carModelInput.value = carModel;
            carYearInput.value = carYear;
            partNameInput.value = partName;
            partNumberInput.value = partNumber;
            conditionInput.value = condition;

            li.remove();
            nextBtn.disabled = false;
        });

        continueBtn.addEventListener("click", () => {
            editBtn.remove();
            continueBtn.remove();

            const confirmBtn = document.createElement("button");
            confirmBtn.className = "confirm-btn";
            confirmBtn.textContent = "Confirm";

            const cancelBtn = document.createElement("button");
            cancelBtn.className = "cancel-btn";
            cancelBtn.textContent = "Cancel";

            li.appendChild(confirmBtn);
            li.appendChild(cancelBtn);

            confirmList.appendChild(li);

            confirmBtn.addEventListener("click", () => {
                li.remove();
                nextBtn.disabled = false;

                completeImg.style.visibility = "visible";
                completeText.textContent = "Part is Ordered!";
            });

            cancelBtn.addEventListener("click", () => {
                li.remove();
                nextBtn.disabled = false;
            });
        });
    });
}