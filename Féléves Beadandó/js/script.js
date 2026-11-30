document.addEventListener("DOMContentLoaded", function() {
    
    const form = document.getElementById("partForm");
    
    if (form) {
        form.addEventListener("submit", function(event) {
            let isValid = true;

            const nameInput = document.getElementById("partName");
            const quantityInput = document.getElementById("quantity");
            
            const nameError = document.getElementById("nameError");
            const quantityError = document.getElementById("quantityError");

            if (nameError) nameError.textContent = "";
            if (quantityError) quantityError.textContent = "";
            if (nameInput) nameInput.style.border = "1px solid #ccc";
            if (quantityInput) quantityInput.style.border = "1px solid #ccc";

            if (nameInput && nameInput.value.trim() === "") {
                nameError.textContent = "A termék megnevezése kötelező mező!";
                nameInput.style.border = "2px solid red";
                isValid = false;
            }

            if (quantityInput) {
                const quantityValue = quantityInput.value.trim();
                if (quantityValue === "" || isNaN(quantityValue)) {
                    quantityError.textContent = "Hiba: Szám helyett nem adhat meg szöveget!";
                    quantityInput.style.border = "2px solid red";
                    isValid = false;
                }
            }

            if (!isValid) {
                event.preventDefault();
            } else {
                event.preventDefault();
                animateAndModify(form);
            }
        });
    }

    function animateAndModify(targetForm) {
        const container = document.querySelector(".container");
        
        if (container) {
            container.style.transition = "all 0.4s ease";
            container.style.transform = "scale(1.02)";
            container.style.backgroundColor = "#fffdf0";

            setTimeout(() => {
                container.style.transform = "scale(1)";
                container.style.backgroundColor = "white";
            }, 400);
        }

        const successMessage = document.createElement("p");
        successMessage.textContent = "Sikeresen rögzítve a rendszerben!";
        successMessage.style.color = "green";
        successMessage.style.fontWeight = "bold";
        
        targetForm.appendChild(successMessage);
    }

    const inventoryTbody = document.getElementById("inventoryData");
    
    if (inventoryTbody) {
        fetch("data/raktar.json")
            .then(response => {
                if (!response.ok) {
                    throw new Error("Nem sikerült betölteni a JSON fájlt!");
                }
                return response.json();
            })
            .then(data => {
                inventoryTbody.innerHTML = "";

                data.forEach(item => {
                    const row = document.createElement("tr");

                    let quantityStyle = "";
                    if (item.quantity <= 5) {
                        quantityStyle = "color: red; font-weight: bold;";
                    }

                    row.innerHTML = `
                        <td>${item.sku}</td>
                        <td>${item.name}</td>
                        <td>${item.category}</td>
                        <td style="${quantityStyle}">${item.quantity} db</td>
                        <td><button class="btn-delete">Törlés</button></td>
                    `;

                    inventoryTbody.appendChild(row);
                });
            })
            .catch(error => {
                console.error(error);
                inventoryTbody.innerHTML = `<tr><td colspan="5" style="color: red; text-align: center;">Hiba történt az adatok betöltése közben!</td></tr>`;
            });
    }
});